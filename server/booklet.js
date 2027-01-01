// server/booklet.js — the ₹49 monthly booklet for parents (no login needed).
// Routed by ?booklet=: order | verify | download
//
// Not a Vercel function itself. api/create-razorpay-order.js dispatches here when
// ?booklet= is present, because Vercel's Hobby plan caps deployments at 12
// functions. /booklet/download is rewritten to ?booklet=download (vercel.json).
// api/razorpay-webhook.js also uses saveBookletOrder for payments whose page
// closed before the browser could confirm them.
//
// The paid PDFs are NOT in this repo (it is public). They live in a private
// Supabase Storage bucket called "booklets" (see supabase/booklet_orders.sql),
// and a buyer gets a short-lived signed link only after Razorpay confirms the
// payment.
import crypto from 'crypto';
import Razorpay from 'razorpay';
import { createClient } from '@supabase/supabase-js';

export const BOOKLET_PRICE_PAISE = 4900; // ₹49, one time. Never taken from the browser.
export const BOOKLET_EDITION = '2027-01';
export const BOOKLET_EDITION_LABEL = 'January 2027';
export const BOOKLET_CLASSES = ['3', '4', '5', '6', '7', '8', '9', '10'];
export const BOOKLET_BUCKET = 'booklets';

// File names in the bucket, the same names as the PDFs that were made.
export const bookletFile = (cls) => `VedicMindAI_Booklet_Class${cls}_January2027.pdf`;

export function keyId() {
  return process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
}

function keySecret() {
  return process.env.RAZORPAY_KEY_SECRET;
}

export function supabaseAdmin() {
  return createClient(
    process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export async function razorpayGet(path) {
  const auth = Buffer.from(`${keyId()}:${keySecret()}`).toString('base64');
  const r = await fetch(`https://api.razorpay.com/v1/${path}`, { headers: { Authorization: `Basic ${auth}` } });
  if (!r.ok) throw new Error(`Razorpay ${path} returned ${r.status}`);
  return r.json();
}

// Signature Razorpay Checkout returns after a payment.
export function checkoutSignatureOk(orderId, paymentId, signature) {
  if (!orderId || !paymentId || !signature) return false;
  const expected = crypto.createHmac('sha256', keySecret()).update(`${orderId}|${paymentId}`).digest('hex');
  return safeEqual(expected, signature);
}

// Our own token for the download link, so the link only works for this order.
export function downloadToken(orderId) {
  return crypto.createHmac('sha256', keySecret()).update(`booklet-download|${orderId}`).digest('hex').slice(0, 32);
}

export function downloadTokenOk(orderId, token) {
  if (!orderId || !token) return false;
  return safeEqual(downloadToken(orderId), String(token));
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// True when Razorpay holds a successful ₹49 booklet payment on this order.
// Checks Razorpay itself, so nothing the browser sends can fake it.
export async function paidBookletOrder(orderId) {
  const order = await razorpayGet(`orders/${encodeURIComponent(orderId)}`);
  if (order?.notes?.product !== 'booklet') return null;
  if (order.amount !== BOOKLET_PRICE_PAISE || order.currency !== 'INR') return null;
  if (order.status !== 'paid') {
    const pays = await razorpayGet(`orders/${encodeURIComponent(orderId)}/payments`);
    const ok = (pays?.items || []).some(p => p.status === 'captured' || p.status === 'authorized');
    if (!ok) return null;
  }
  return order;
}

// Records the order for his follow-up on WhatsApp. Never blocks a buyer:
// if supabase/booklet_orders.sql has not been run yet, this quietly does nothing.
export async function saveBookletOrder(row) {
  try {
    await supabaseAdmin().from('booklet_orders').upsert(
      { ...row, updated_at: new Date().toISOString() },
      { onConflict: 'razorpay_order_id' }
    );
  } catch (e) {
    console.warn('booklet: saving order row failed (non-critical):', e.message);
  }
}

const page = (title, text) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title}</title></head>
<body style="font-family:system-ui,sans-serif;background:#F8FAFF;color:#0A1628;margin:0;padding:48px 20px">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:16px;padding:24px;box-shadow:0 4px 24px rgba(10,22,40,.1)">
<h1 style="font-size:22px;margin:0 0 10px">${title}</h1><p style="font-size:15px;line-height:1.6;color:#4B5563;margin:0 0 16px">${text}</p>
<a href="https://www.vedicmindai.in/" style="color:#E8751A;font-weight:700">VedicMindAI home</a></div></body></html>`;

async function orderHandler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { cls, phone, name } = req.body || {};
    const c = String(cls || '');
    const p = String(phone || '').replace(/\D/g, '');
    if (!BOOKLET_CLASSES.includes(c)) return res.status(400).json({ error: 'Please pick a class from 3 to 10.' });
    if (!/^[6-9]\d{9}$/.test(p)) return res.status(400).json({ error: 'Please enter a 10-digit WhatsApp number.' });
    const cleanName = String(name || '').trim().slice(0, 80);

    const razorpay = new Razorpay({ key_id: keyId(), key_secret: process.env.RAZORPAY_KEY_SECRET });
    const order = await razorpay.orders.create({
      amount: BOOKLET_PRICE_PAISE,
      currency: 'INR',
      receipt: `vm_booklet_${BOOKLET_EDITION}_c${c}_${Date.now()}`.slice(0, 40),
      notes: { product: 'booklet', edition: BOOKLET_EDITION, child_class: c, phone: `+91${p}`, name: cleanName },
    });

    await saveBookletOrder({
      razorpay_order_id: order.id,
      edition: BOOKLET_EDITION,
      child_class: c,
      phone: `+91${p}`,
      name: cleanName || null,
      amount_paise: BOOKLET_PRICE_PAISE,
      status: 'created',
    });

    return res.status(200).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: keyId(),
      description: `Class ${c} booklet, ${BOOKLET_EDITION_LABEL}`,
    });
  } catch (error) {
    console.error('booklet-order error:', error);
    return res.status(500).json({ error: 'Could not start the payment. Please try again.' });
  }
}

async function verifyHandler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = req.body || {};
  try {
    if (!checkoutSignatureOk(orderId, paymentId, signature)) {
      return res.status(400).json({ error: 'We could not confirm this payment.' });
    }
    const order = await paidBookletOrder(orderId);
    if (!order) return res.status(400).json({ error: 'We could not confirm this payment.' });

    await saveBookletOrder({
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      child_class: order.notes.child_class,
      phone: order.notes.phone,
      edition: order.notes.edition,
      amount_paise: order.amount,
      status: 'paid',
      paid_at: new Date().toISOString(),
    });

    return res.status(200).json({
      ok: true,
      cls: order.notes.child_class,
      paymentId,
      downloadUrl: `/booklet/download?o=${encodeURIComponent(orderId)}&t=${downloadToken(orderId)}`,
    });
  } catch (error) {
    console.error('booklet-verify error:', error);
    return res.status(500).json({ error: 'Payment received, but the download link could not be made. We will send it on WhatsApp.', paymentId });
  }
}

async function downloadHandler(req, res) {
  const orderId = String(req.query?.o || '');
  const token = String(req.query?.t || '');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!downloadTokenOk(orderId, token)) {
    return res.status(403).send(page('This link is not valid', 'Please use the download link you got after paying. If you paid and lost it, message us on WhatsApp at +91 85730 00191.'));
  }
  try {
    const order = await paidBookletOrder(orderId);
    if (!order) {
      return res.status(402).send(page('Payment not found yet', 'We could not see a completed payment for this order. If money left your account, message us on WhatsApp at +91 85730 00191 and we will help.'));
    }
    const { data, error } = await supabaseAdmin().storage
      .from(BOOKLET_BUCKET)
      .createSignedUrl(bookletFile(order.notes.child_class), 3600, { download: true });
    if (error || !data?.signedUrl) throw new Error(error?.message || 'no signed url');
    res.setHeader('Location', data.signedUrl);
    return res.status(302).end();
  } catch (e) {
    console.error('booklet-download error:', e.message);
    return res.status(200).send(page('Your payment is received', `Thank you. Your booklet will reach you on WhatsApp shortly. Your order number is ${orderId.replace(/[^\w]/g, '')}.`));
  }
}

export default async function bookletHandler(req, res) {
  const action = String(req.query?.booklet || '');
  if (action === 'download') return downloadHandler(req, res);
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (action === 'order') return orderHandler(req, res);
  if (action === 'verify') return verifyHandler(req, res);
  return res.status(404).json({ error: 'Unknown booklet action' });
}
