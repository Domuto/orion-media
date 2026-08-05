/**
 * Contact endpoint.
 *
 * Right now this just validates and logs. To actually deliver mail, install a
 * provider and send from here — e.g. with Resend:
 *
 *   npm i resend
 *
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   await resend.emails.send({
 *     from: "site@orionmediaco.com",
 *     to: "hello@orionmediaco.com",
 *     subject: `New enquiry — ${name}`,
 *     text: body,
 *   });
 *
 * Add RESEND_API_KEY in Vercel → Settings → Environment Variables.
 */

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { name = "", email = "", company = "", message = "", services = [] } = payload || {};

  if (!name.trim() || !email.trim()) {
    return Response.json({ ok: false, error: "Name and email are required." }, { status: 422 });
  }

  console.log("[contact]", {
    name,
    email,
    company,
    services,
    message: message.slice(0, 500),
  });

  return Response.json({ ok: true });
}
