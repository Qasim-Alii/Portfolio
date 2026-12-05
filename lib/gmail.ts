import nodemailer from "nodemailer";

/**
 * Sends mail from Qasim's own Gmail account over SMTP, using a Google
 * App Password (https://myaccount.google.com/apppasswords — needs 2-Step
 * Verification). Mail sent this way also appears in his Gmail "Sent" folder.
 *
 * Env:
 *   GMAIL_USER          the Gmail address to send from
 *   GMAIL_APP_PASSWORD  the 16-character App Password (spaces are ignored)
 */

const user = process.env.GMAIL_USER;
const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

export const gmailConfigured = Boolean(user && pass);

let transport: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransport() {
  if (!transport) {
    transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });
  }
  return transport;
}

export async function sendFromGmail(opts: {
  to: string;
  fromName: string;
  subject: string;
  text: string;
  html: string;
}) {
  if (!gmailConfigured) throw new Error("Gmail is not configured");
  await getTransport().sendMail({
    from: { name: opts.fromName, address: user! },
    to: opts.to,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
}
