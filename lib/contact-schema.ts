import { z } from 'zod'

export const contactIntentValues = ['Custom Software', 'Data & Automation', 'Tech Consulting', 'General Inquiry'] as const

export const contactIntentOptions = [
  { value: 'Custom Software', description: 'Web, mobile, or internal tools tailored to you.' },
  { value: 'Data & Automation', description: 'Streamline workflows and integrate smart tools.' },
  { value: 'Tech Consulting', description: 'Strategy and architecture for your growing business.' },
  { value: 'General Inquiry', description: 'General chat, Partnerships, or pricing questions.' },
] as const

export const contactFieldSchemas = {
  name: z.string().trim().min(2, 'Please add your name.').max(100, 'Please keep your name under 100 characters.'),
  email: z.email('Enter a valid email address.'),
  intent: z.enum(contactIntentValues),
  message: z.string().trim().min(10, 'A little more detail will help us get started.').max(3000, 'Please keep your message under 3,000 characters.'),
}

export const contactSchema = z.object({ ...contactFieldSchemas, website: z.string().optional() })

export type ContactInput = z.infer<typeof contactSchema>
export type ContactFormValues = Omit<ContactInput, 'intent'> & { intent: ContactInput['intent'] | '' }
