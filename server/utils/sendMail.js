const nodemailer = require('nodemailer');

// Optional: emails you each new contact message. Does nothing until MAIL_USER and MAIL_PASS are set in .env
module.exports = async function sendMail({ name, email, message }) {
  if (!process.env.MAIL_USER || !process.env.MAIL_PASS) return;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_TO || process.env.MAIL_USER,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
};
