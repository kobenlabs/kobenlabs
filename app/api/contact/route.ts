import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { contactSchema } from '@/lib/contact-schema'

const recentRequests = new Map<string, number[]>()
const WINDOW_MS = 60_000
const MAX_REQUESTS = 5

const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'kobenlabslimited@gmail.com'
const SENDER_EMAIL = process.env.RESEND_FROM_EMAIL || 'Koben Labs Inquiries <onboarding@resend.dev>'

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function buildEmailHtml(data: {
  name: string
  email: string
  intent: string
  message: string
  ip: string
  timestamp: string
}) {
  const safeName = escapeHtml(data.name)
  const safeEmail = escapeHtml(data.email)
  const safeIntent = escapeHtml(data.intent)
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />')

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Inquiry — Koben Labs</title>
</head>
<body style="margin: 0; padding: 32px 16px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
  <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.05);">
    <!-- Header -->
    <tr>
      <td style="background: #0f172a; padding: 26px 32px; border-bottom: 3px solid #1a38b3;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td>
              <div style="font-size: 18px; font-weight: 800; letter-spacing: 0.12em; color: #ffffff; text-transform: uppercase;">
                KŌBEN LABS
              </div>
              <div style="font-size: 12px; color: #94a3b8; margin-top: 4px; letter-spacing: 0.04em;">
                New Website Inquiry &bull; ${data.timestamp}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Content -->
    <tr>
      <td style="padding: 32px;">
        <h2 style="margin: 0 0 20px 0; font-size: 20px; font-weight: 700; color: #0f172a;">
          You received a new inquiry from ${safeName}
        </h2>

        <!-- Details Card -->
        <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 24px;">
          <tr>
            <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; width: 120px; font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
              Name
            </td>
            <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; font-size: 15px; font-weight: 600; color: #0f172a;">
              ${safeName}
            </td>
          </tr>
          <tr>
            <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
              Email
            </td>
            <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; font-size: 15px; color: #1a38b3; font-weight: 500;">
              <a href="mailto:${safeEmail}" style="color: #1a38b3; text-decoration: underline;">${safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 14px 20px; font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
              Focus Area
            </td>
            <td style="padding: 14px 20px; font-size: 14px; font-weight: 600; color: #0f172a;">
              <span style="display: inline-block; background: #e0e7ff; color: #3730a3; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700;">
                ✦ ${safeIntent}
              </span>
            </td>
          </tr>
        </table>

        <!-- Message Box -->
        <div style="margin-bottom: 24px;">
          <div style="font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
            Message Details
          </div>
          <div style="background: #ffffff; border: 1px solid #cbd5e1; border-left: 4px solid #1a38b3; border-radius: 8px; padding: 18px; font-size: 15px; line-height: 1.6; color: #1e293b;">
            ${safeMessage}
          </div>
        </div>

        <!-- Quick Action Reply Button -->
        <table width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-top: 28px;">
          <tr>
            <td align="center">
              <a href="mailto:${safeEmail}?subject=Re:%20Inquiry%20%E2%80%94%20Koben%20Labs" style="display: inline-block; background: #1a38b3; color: #ffffff; padding: 12px 28px; border-radius: 999px; font-size: 14px; font-weight: 600; text-decoration: none; box-shadow: 0 4px 12px rgba(26, 56, 179, 0.25);">
                Reply directly to ${safeName} &rarr;
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background: #f8fafc; padding: 18px 32px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
        Inquiry sent via <a href="https://www.kobenlabs.com" style="color: #64748b; text-decoration: underline;">kobenlabs.com</a> &bull; Sender IP: ${escapeHtml(data.ip)}
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const now = Date.now()
  const recent = (recentRequests.get(forwardedFor) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    return NextResponse.json({ error: 'Please wait a moment before trying again.' }, { status: 429 })
  }
  recentRequests.set(forwardedFor, [...recent, now])

  try {
    const payload = await request.json()
    const result = contactSchema.safeParse(payload)
    if (!result.success) {
      return NextResponse.json({ error: 'Please check the form and try again.' }, { status: 400 })
    }

    // Silent drop for bot submissions hitting the honeypot field
    if (result.data.website) {
      return NextResponse.json({ ok: true })
    }

    const { name, email, intent, message } = result.data
    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'UTC',
      dateStyle: 'medium',
      timeStyle: 'short',
    }) + ' UTC'

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.warn('[contact] RESEND_API_KEY environment variable is not configured. Form response logged to console:', {
        name,
        email,
        intent,
        message,
        recipient: RECIPIENT_EMAIL,
      })
      return NextResponse.json({ ok: true, notice: 'Simulated delivery (RESEND_API_KEY not configured)' })
    }

    const resend = new Resend(apiKey)
    const htmlContent = buildEmailHtml({
      name,
      email,
      intent,
      message,
      ip: forwardedFor,
      timestamp,
    })

    const textContent = `New Inquiry from ${name} (${email})
Focus Area: ${intent}
Submitted: ${timestamp}
IP: ${forwardedFor}

Message:
${message}

---
Reply directly by replying to this email or writing to ${email}.`

    const { data: resendData, error: resendError } = await resend.emails.send({
      from: SENDER_EMAIL,
      to: [RECIPIENT_EMAIL],
      replyTo: email,
      subject: `New Inquiry: [${intent}] from ${name} — Koben Labs`,
      html: htmlContent,
      text: textContent,
    })

    if (resendError) {
      console.error('[contact] Resend email delivery failed:', resendError)
      return NextResponse.json(
        { error: 'We could not send your message right now. Please try again or email us directly.' },
        { status: 502 }
      )
    }

    console.info('[contact] Inquiry successfully dispatched via Resend to', RECIPIENT_EMAIL, 'id:', resendData?.id)
    return NextResponse.json({ ok: true, id: resendData?.id })
  } catch (error) {
    console.error('[contact] Unexpected error handling contact inquiry:', error)
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
}
