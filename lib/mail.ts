import sgMail from '@sendgrid/mail'

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY
const ADMIN_NOTIFICATION_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || ''

if (SENDGRID_API_KEY) sgMail.setApiKey(SENDGRID_API_KEY)

export async function sendSignupNotification({ toEmail, name }: { toEmail: string, name?: string }) {
  if (!SENDGRID_API_KEY) {
    console.log('SendGrid API key not configured — signup notification skipped')
    console.log('Signup:', { toEmail, name })
    return
  }

  const msgToAdmin = {
    to: ADMIN_NOTIFICATION_EMAIL,
    from: 'no-reply@manageit.local',
    subject: `New user signup: ${toEmail}`,
    text: `${name || toEmail} signed up for ManageIt (${toEmail}).`,
  }

  const msgToUser = {
    to: toEmail,
    from: 'no-reply@manageit.local',
    subject: `Welcome to ManageIt`,
    text: `Hi ${name || ''},\n\nThanks for signing up for ManageIt.`
  }

  await Promise.all([
    sgMail.send(msgToAdmin),
    sgMail.send(msgToUser)
  ])
}
