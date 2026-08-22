import { NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"

const ContactSchema = z.object({
  from_name: z.string().trim().min(1, "Name is required").max(100),
  from_email: z.string().trim().email("Enter a valid email address").max(200),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Message is required").max(5000),
  // Hidden in the UI, so anything in here came from a bot.
  website: z.string().max(200).optional(),
})

// Best effort throttle. Serverless instances do not share memory, so this slows
// floods that reuse a warm instance rather than enforcing a global cap.
const MAX_PER_WINDOW = 5
const WINDOW_MS = 60 * 60 * 1000
const MAX_TRACKED_IPS = 10_000
const hits = new Map<string, number[]>()

// Without this the Map keeps one entry per distinct IP for the life of the instance.
const sweep = (now: number) => {
  for (const [key, times] of hits) {
    if (!times.length || now - times[times.length - 1] >= WINDOW_MS) hits.delete(key)
  }
}

const recentHits = (ip: string) => {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length) hits.set(ip, recent)
  else hits.delete(ip)
  if (hits.size > MAX_TRACKED_IPS) sweep(now)
  return recent
}

const isRateLimited = (ip: string) => recentHits(ip).length >= MAX_PER_WINDOW

// Only real sends count, so a typo in the form never burns someone's budget.
const recordSend = (ip: string) => hits.set(ip, [...recentHits(ip), Date.now()])

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => ESCAPES[c])

const shell = (heading: string, body: string) => `
<div style="margin:0;padding:24px;background:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
    <div style="background:#0a0a0a;padding:20px 28px;">
      <p style="margin:0;color:#00e5ff;font-size:13px;letter-spacing:1px;text-transform:uppercase;">${heading}</p>
    </div>
    <div style="padding:28px;color:#1f2937;font-size:15px;line-height:1.6;">
      ${body}
    </div>
    <div style="padding:16px 28px;background:#fafafa;border-top:1px solid #e5e7eb;">
      <p style="margin:0;color:#9ca3af;font-size:12px;">Sent from tayyabsajjad.com</p>
    </div>
  </div>
</div>`

const row = (label: string, value: string) => `
  <p style="margin:0 0 4px;color:#00a4b8;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">${label}</p>
  <p style="margin:0 0 18px;color:#111827;">${value}</p>`

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please try again later." },
      { status: 429 },
    )
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const parsed = ContactSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid form data." },
      { status: 400 },
    )
  }

  const { website, from_name, from_email, subject, message } = parsed.data

  // Report success so bots never learn the honeypot caught them.
  if (website) {
    return NextResponse.json({ ok: true })
  }

  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL

  if (!process.env.RESEND_API_KEY || !from || !to) {
    console.error("Contact form is missing RESEND_API_KEY, CONTACT_FROM_EMAIL or CONTACT_TO_EMAIL")
    return NextResponse.json({ error: "Email is not configured." }, { status: 500 })
  }

  // Constructed per request. Resend throws on a missing key, and Next evaluates
  // route modules at build time, so a module scope client breaks the build.
  const resend = new Resend(process.env.RESEND_API_KEY)

  const safe = {
    name: escapeHtml(from_name),
    email: escapeHtml(from_email),
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\n/g, "<br />"),
  }

  const notification = await resend.emails.send({
    from,
    to,
    replyTo: from_email,
    subject: `New message from ${from_name}: ${subject}`,
    html: shell(
      "New portfolio message",
      row("From", safe.name) +
        row("Email", `<a href="mailto:${safe.email}" style="color:#00a4b8;">${safe.email}</a>`) +
        row("Subject", safe.subject) +
        row("Message", safe.message),
    ),
  })

  if (notification.error) {
    console.error("Resend notification failed:", notification.error)
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 502 },
    )
  }

  // The recipient here is whatever address the caller typed, so the body is fixed
  // text with nothing caller supplied in it. Echoing their name, subject or message
  // back would turn this route into a relay for delivering arbitrary content from a
  // domain that passes SPF, DKIM and DMARC.
  // The auto reply is a courtesy, so a failure here must not fail the request.
  const autoReply = await resend.emails.send({
    from,
    to: from_email,
    replyTo: to,
    subject: "Thanks for reaching out",
    html: shell(
      "Message received",
      `<p style="margin:0 0 16px;">Hi there,</p>
       <p style="margin:0 0 16px;">Thanks for getting in touch. Your message landed safely and I will get back to you shortly.</p>
       <p style="margin:20px 0 0;">Best,<br />Tayyab Sajjad</p>`,
    ),
  })

  if (autoReply.error) {
    console.error("Resend auto reply failed:", autoReply.error)
  }

  recordSend(ip)
  return NextResponse.json({ ok: true })
}
