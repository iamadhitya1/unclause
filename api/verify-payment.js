import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { razorpay_payment_id, razorpay_subscription_id, razorpay_signature } = req.body;

  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_payment_id + '|' + razorpay_subscription_id)
    .digest('hex');

  if (expected === razorpay_signature) {
    res.json({ valid: true, subscriptionId: razorpay_subscription_id });
  } else {
    res.status(400).json({ valid: false });
  }
}
