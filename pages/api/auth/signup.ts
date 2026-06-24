import type { NextApiRequest, NextApiResponse } from 'next'
import bcrypt from 'bcrypt'
import prisma from '../../../lib/prisma'
import { sendSignupNotification } from '../../../lib/mail'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { email, password, name } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Missing email or password' })

  try {
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) return res.status(400).json({ error: 'User already exists' })

    const hash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { email, passwordHash: hash, name } })

    // send notification to admin and welcome email to user
    try {
      await sendSignupNotification({ toEmail: email, name })
      await prisma.notification.create({ data: { userId: user.id, channel: 'email', status: 'sent', payload: { event: 'signup', email } } })
    } catch (e) {
      console.error('Notification error', e)
      await prisma.notification.create({ data: { userId: user.id, channel: 'email', status: 'failed', payload: { event: 'signup', error: String(e) } } })
    }

    return res.status(201).json({ id: user.id, email: user.email })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Server error' })
  }
}
