import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: String(process.env.SMTP_SECURE || 'false') === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail(to: string, subject: string, html: string) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) return;
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to,
    subject,
    html,
  });
}

export const templates = {
  resetPassword: (name: string, resetUrl: string) => `<h2>Hello ${name}</h2><p>Reset your password:</p><a href="${resetUrl}">${resetUrl}</a>`,
  inquiryToOwner: (propertyTitle: string, sender: string, message: string) => `<h2>New inquiry for ${propertyTitle}</h2><p>From: ${sender}</p><p>${message}</p>`,
  inquiryConfirmation: (propertyTitle: string) => `<p>Your inquiry for <strong>${propertyTitle}</strong> has been sent.</p>`,
  listingReview: (title: string, status: string) => `<p>Your listing <strong>${title}</strong> is now: ${status}.</p>`,
  newListingAdmin: (title: string) => `<p>New listing submitted: <strong>${title}</strong>.</p>`,
};
