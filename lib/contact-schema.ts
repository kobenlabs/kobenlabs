import { z } from 'zod'

const freeMailDomains = new Set(['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'proton.me', 'protonmail.com'])

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please add your name.').max(100, 'Please keep your name under 100 characters.'),
  email: z.email('Enter a valid work email.').refine((email) => !freeMailDomains.has(email.split('@')[1]?.toLowerCase() ?? ''), 'Please use your work email so we know where to reply.'),
  message: z.string().trim().min(10, 'A little more detail will help us get started.').max(3000, 'Please keep your message under 3,000 characters.'),
  website: z.string().optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
