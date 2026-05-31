import nodemailer from 'nodemailer';
import { IOrder } from '../models/Order';

const fmt = (paise: number) => `₹${(paise / 100).toFixed(2)}`;

function buildTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return null;
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
}

export async function sendOrderConfirmation(order: IOrder) {
  const transporter = buildTransporter();
  if (!transporter) {
    console.log('📧 Email not configured — skipping confirmation');
    return;
  }

  const rows = order.items.map(i => `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #1e1e1e;">
        <img src="${i.image}" width="56" height="56" style="border-radius:6px;object-fit:cover;" />
      </td>
      <td style="padding:10px 12px;border-bottom:1px solid #1e1e1e;color:#e5e5e5;">
        ${i.name} <span style="color:#737373;font-size:13px;">/ ${i.size} × ${i.quantity}</span>
      </td>
      <td style="padding:10px 12px;border-bottom:1px solid #1e1e1e;color:#d4a853;text-align:right;font-weight:600;">
        ${fmt(i.price * i.quantity)}
      </td>
    </tr>`).join('');

  const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:40px 16px;background:#0a0a0a;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;background:#111;border:1px solid #1e1e1e;border-radius:12px;overflow:hidden;">
    <div style="padding:32px;background:#0a0a0a;border-bottom:1px solid #1e1e1e;text-align:center;">
      <p style="margin:0;font-size:11px;letter-spacing:.25em;color:#737373;text-transform:uppercase;">Confirmed</p>
      <h1 style="margin:8px 0 0;font-size:26px;letter-spacing:.15em;color:#d4a853;font-weight:900;text-transform:uppercase;">VOID WEAR</h1>
    </div>
    <div style="padding:32px;">
      <p style="margin:0 0 4px;color:#737373;font-size:14px;">Hey ${order.customerName || 'there'} —</p>
      <p style="margin:0 0 24px;color:#e5e5e5;font-size:18px;font-weight:600;">Your order is confirmed.</p>
      <div style="background:#0a0a0a;border-radius:8px;padding:14px 16px;margin-bottom:24px;">
        <span style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#525252;">Order ID</span>
        <p style="margin:4px 0 0;font-family:monospace;color:#d4a853;font-size:14px;">#${String(order._id).slice(-8).toUpperCase()}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        ${rows}
        <tr>
          <td colspan="2" style="padding:14px 12px;color:#737373;text-align:right;font-size:14px;">Total</td>
          <td style="padding:14px 12px;color:#d4a853;text-align:right;font-size:20px;font-weight:700;">${fmt(order.totalPrice)}</td>
        </tr>
      </table>
      <p style="color:#525252;font-size:13px;line-height:1.7;">
        We'll send tracking details once your order ships.<br/>
        Estimated delivery: <strong style="color:#e5e5e5;">5–7 business days</strong>
      </p>
    </div>
    <div style="padding:20px 32px;background:#0a0a0a;border-top:1px solid #1e1e1e;text-align:center;">
      <p style="margin:0;color:#2a2a2a;font-size:11px;">© ${new Date().getFullYear()} VOID WEAR · All rights reserved</p>
    </div>
  </div>
</body></html>`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || '"VOID WEAR" <noreply@voidwear.co>',
    to:   order.customerEmail,
    subject: `Order Confirmed — #${String(order._id).slice(-8).toUpperCase()}`,
    html,
  });
  console.log(`📧 Confirmation sent to ${order.customerEmail}`);
}
