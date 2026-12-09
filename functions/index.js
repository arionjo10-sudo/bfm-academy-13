/* BFM Academy mail sender.
   The Academy writes a message to the database at  mail/<id>.  This function notices it and sends it
   through Google Workspace. Replies go to academy@, automatic mail comes from noreply@.
   Setup steps are in docs/SETUP-EMAIL.md. */
const { onValueCreated } = require('firebase-functions/v2/database');
const { defineSecret, defineString } = require('firebase-functions/params');
const nodemailer = require('nodemailer');

const GMAIL_APP_PASSWORD = defineSecret('GMAIL_APP_PASSWORD');           /* app password of the mailbox below */
const SMTP_USER   = defineString('SMTP_USER',   { default: 'academy@bushwickfamcogop.org' });   /* the real mailbox that signs in */
const FROM_EMAIL  = defineString('FROM_EMAIL',  { default: 'noreply@bushwickfamcogop.org' });   /* what people see as the sender */
const REPLY_EMAIL = defineString('REPLY_EMAIL', { default: 'academy@bushwickfamcogop.org' });   /* where replies go */
const FROM_NAME   = defineString('FROM_NAME',   { default: 'BFM Academy' });

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const OK_EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

/* Plain, warm wrapper used for every message. */
function html(subject, text) {
  const paras = String(text).split(/\n{2,}/).map(p => '<p style="margin:0 0 14px">' + esc(p).replace(/\n/g, '<br>') + '</p>').join('');
  return '<div style="background:#f6f3ec;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e4dccb;border-radius:8px;overflow:hidden">' +
    '<div style="background:#0E0E0D;color:#C6A75E;padding:16px 22px;font-size:17px;font-weight:bold;letter-spacing:.04em">BFM ACADEMY</div>' +
    '<div style="padding:22px;color:#222;font-size:16px;line-height:1.55"><h2 style="margin:0 0 14px;font-size:19px;color:#111">' + esc(subject) + '</h2>' + paras + '</div>' +
    '<div style="padding:14px 22px;border-top:1px solid #eee;color:#777;font-size:13px;line-height:1.5">Bushwick Family Ministries · Church of God of Prophecy<br>Questions? Reply to this email or write to ' + esc(REPLY_EMAIL.value()) + '.</div>' +
    '</div></div>';
}

exports.sendAcademyMail = onValueCreated(
  { ref: '/mail/{id}', secrets: [GMAIL_APP_PASSWORD], region: 'us-central1', maxInstances: 5 },
  async event => {
    const snap = event.data, m = snap.val() || {};
    const fail = async why => { await snap.ref.update({ status: 'error', error: String(why).slice(0, 300), doneAt: Date.now() }); };
    try {
      const to = String(m.to || '').trim();
      const subject = String(m.subject || '').trim().slice(0, 150);
      const text = String(m.text || '').trim().slice(0, 5000);
      if (!OK_EMAIL.test(to)) return fail('Invalid recipient');
      if (!subject || !text) return fail('Missing subject or message');
      const tx = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true,
        auth: { user: SMTP_USER.value(), pass: GMAIL_APP_PASSWORD.value() } });
      await tx.sendMail({
        from: { name: FROM_NAME.value(), address: FROM_EMAIL.value() },
        replyTo: REPLY_EMAIL.value(),
        to, subject, text: text + '\n\n-- \nBFM Academy, Bushwick Family Ministries\nQuestions? Reply to this email.', html: html(subject, text)
      });
      await snap.ref.update({ status: 'sent', error: null, doneAt: Date.now() });
    } catch (e) {
      await fail((e && e.message) || 'Send failed');
    }
  }
);
