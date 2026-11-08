import { NextResponse } from 'next/server'
import { contactSchema } from '@/lib/contact-schema'

const recentRequests = new Map<string, number[]>()
const WINDOW_MS = 60_000
const MAX_REQUESTS = 5

export async function POST(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const now = Date.now()
  const recent = (recentRequests.get(forwardedFor) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) return NextResponse.json({ error: 'Please wait a moment before trying again.' }, { status: 429 })
  recentRequests.set(forwardedFor, [...recent, now])

  try {
    const payload = await request.json()
    const result = contactSchema.safeParse(payload)
    if (!result.success) return NextResponse.json({ error: 'Please check the form and try again.' }, { status: 400 })
    if (result.data.website) return NextResponse.json({ ok: true })

    // TODO: Deliver validated inquiries through the configured email provider.
    console.info('[contact] Valid inquiry received', { name: result.data.name, email: result.data.email })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
}
