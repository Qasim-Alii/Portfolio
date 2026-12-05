/**
 * Email sent when a visitor submits the project brief.
 *
 * It is written to read well for both sides: Qasim receives it, and when he
 * hits Reply the client sees this summary quoted underneath his answer — so
 * the wording stays neutral and the layout uses email-safe tables with
 * inline styles (Gmail, Outlook and Apple Mail all render it the same way).
 */

type Brief = {
  name: string;
  email: string;
  needs: string[];
  timeline: string | null;
  details: string;
  siteUrl: string;
  ownerName: string;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

function submittedAt() {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Karachi",
  }).format(new Date()) + " PKT";
}

function row(label: string, valueHtml: string, last = false) {
  return `
    <tr>
      <td style="padding:14px 0;${last ? "" : "border-bottom:1px solid #ecece7;"}width:132px;vertical-align:top;font:600 11px/1.6 ${font};letter-spacing:1.4px;text-transform:uppercase;color:#8a8a84;">${label}</td>
      <td style="padding:14px 0;${last ? "" : "border-bottom:1px solid #ecece7;"}vertical-align:top;font:400 15px/1.6 ${font};color:#141414;">${valueHtml}</td>
    </tr>`;
}

function chip(text: string) {
  return `<span style="display:inline-block;margin:0 6px 6px 0;padding:4px 12px;border-radius:999px;background:#f3fbd6;border:1px solid #dcef9a;font:600 13px/1.5 ${font};color:#3f4d06;">${esc(text)}</span>`;
}

/**
 * `owner`  — the notification Qasim receives.
 * `client` — the confirmation copy sent back to the visitor.
 */
export function buildBriefEmail(b: Brief, variant: "owner" | "client" = "owner") {
  const client = variant === "client";
  const first = b.name.split(" ")[0] || b.name;
  const needsText = b.needs.length ? b.needs.join(", ") : "Not specified";
  const when = submittedAt();
  const host = b.siteUrl.replace(/^https?:\/\//, "");

  const subject = client
    ? `Thanks ${first} — I've received your project brief`
    : `Project brief from ${b.name} · ${needsText}`;

  const preheader = client
    ? `A copy of the brief you sent ${b.ownerName}: ${needsText}.`
    : `${first} sent a project brief: ${needsText}${b.timeline ? ` · ${b.timeline}` : ""}.`;

  const title = client ? `Thanks, ${first} — your brief is in.` : `Project brief from ${b.name}`;

  const intro = client
    ? `I've received the project brief you sent through my portfolio. Here's a copy for your records — I'll reply to you at this address.`
    : "";

  const footerHtml = client
    ? `Have something to add? Just reply to this email — it comes straight to me.<br /><br />
       <span style="color:#141414;font-weight:600;">${esc(b.ownerName)}</span><br />
       <a href="${esc(b.siteUrl)}" style="color:#4a5b00;text-decoration:underline;">${esc(host)}</a>`
    : `Reply to this email to continue the conversation.`;

  const text = [
    client ? `Hi ${first},` : `PROJECT BRIEF — ${b.ownerName.toUpperCase()}`,
    client ? "" : `Submitted ${when} via ${host}`,
    ...(client ? [intro, "", `Submitted ${when} via ${host}`] : []),
    "",
    `Name:         ${b.name}`,
    `Email:        ${b.email}`,
    `Looking for:  ${needsText}`,
    `Timeline:     ${b.timeline ?? "Not specified"}`,
    "",
    "Message",
    "-------",
    b.details || "No extra details were added.",
    "",
    client
      ? `Have something to add? Just reply to this email — it comes straight to me.\n\n${b.ownerName}\n${b.siteUrl}`
      : "Reply to this email to continue the conversation.",
  ].join("\n");

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f4f4f0;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f0;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background:#ffffff;border:1px solid #e6e6e0;border-radius:18px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="background:#0a0a0b;padding:22px 32px;">
                <span style="font:700 12px/1 ${font};letter-spacing:3px;color:#c6f432;">${esc(b.ownerName.toUpperCase())}</span>
                <span style="font:500 12px/1 ${font};letter-spacing:3px;color:#7d7d78;">&nbsp;&nbsp;/&nbsp;&nbsp;PROJECT BRIEF</span>
              </td>
            </tr>
            <tr><td style="height:3px;background:#c6f432;line-height:3px;font-size:0;">&nbsp;</td></tr>

            <!-- Title -->
            <tr>
              <td style="padding:30px 32px 6px;">
                <h1 style="margin:0;font:700 24px/1.25 ${font};letter-spacing:-0.4px;color:#0f0f0f;">${esc(title)}</h1>
                ${intro ? `<p style="margin:12px 0 0;font:400 15px/1.7 ${font};color:#2a2a2a;">${esc(intro)}</p>` : ""}
                <p style="margin:8px 0 0;font:400 14px/1.6 ${font};color:#77776f;">
                  Submitted ${esc(when)} via
                  <a href="${esc(b.siteUrl)}" style="color:#4a5b00;text-decoration:underline;">${esc(host)}</a>
                </p>
              </td>
            </tr>

            <!-- Details -->
            <tr>
              <td style="padding:14px 32px 4px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${row("Name", esc(b.name))}
                  ${row("Email", `<a href="mailto:${esc(b.email)}" style="color:#141414;text-decoration:underline;">${esc(b.email)}</a>`)}
                  ${row("Looking for", b.needs.length ? b.needs.map(chip).join("") : `<span style="color:#8a8a84;">Not specified</span>`)}
                  ${row("Timeline", b.timeline ? esc(b.timeline) : `<span style="color:#8a8a84;">Not specified</span>`, true)}
                </table>
              </td>
            </tr>

            <!-- Message -->
            <tr>
              <td style="padding:18px 32px 8px;">
                <p style="margin:0 0 10px;font:600 11px/1.6 ${font};letter-spacing:1.4px;text-transform:uppercase;color:#8a8a84;">Message</p>
                <div style="background:#f7f7f3;border-left:3px solid #c6f432;border-radius:0 12px 12px 0;padding:16px 18px;font:400 15px/1.7 ${font};color:#1c1c1c;white-space:pre-wrap;">${
                  b.details ? esc(b.details) : `<span style="color:#8a8a84;">No extra details were added.</span>`
                }</div>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:22px 32px 28px;">
                <p style="margin:0;padding-top:18px;border-top:1px solid #ecece7;font:400 13px/1.6 ${font};color:#8a8a84;">
                  ${footerHtml}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
