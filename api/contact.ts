// Vercel function: receives the contact letter and emails it to Juan through Resend.
// Needs RESEND_API_KEY (and CONTACT_TO, the inbox) in the Vercel project settings.
// Without a verified domain, Resend only delivers to the Resend account owner, so the inbox is configurable.
const TO = process.env.CONTACT_TO || "simontellez05@gmail.com";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ponytail: no rate limit; add one (e.g. Vercel firewall rule) if spam shows up.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (body?.website) return Response.json({ ok: true }); // honeypot: pretend it worked
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!name || name.length > 100 || !message || message.length > 3000 || email.length > 200 || !EMAIL.test(email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [TO],
      reply_to: email,
      subject: `Portfolio letter from ${name}`,
      text: `${message}\n\n${name} <${email}>`,
    }),
  }).catch(() => null);

  if (!sent?.ok) {
    console.error("Resend failed", sent?.status ?? "network error");
    return Response.json({ error: "send failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
