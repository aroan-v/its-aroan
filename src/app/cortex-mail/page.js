import Link from 'next/link'
import Shell, { Section } from './Shell'

const description = "A private tool that lets Aroan's AI assistant search and read his own email."

export const metadata = {
  title: 'cortex-mail',
  description,
  robots: { index: false, follow: false },
  openGraph: { title: 'cortex-mail', description, url: '/cortex-mail' },
  twitter: { card: 'summary', title: 'cortex-mail', description },
}

export default function CortexMail() {
  return (
    <Shell
      title="cortex-mail"
      lead="A private tool that lets my AI assistant search and read my own email, so I can ask for a receipt or a date instead of digging for it."
    >
      <Section title="What it does">
        <ul>
          <li>Searches my Gmail accounts when I ask it to, or when one of my own reminders needs to check for an email.</li>
          <li>Opens a message and shows its text to the assistant working for me.</li>
          <li>Has read-only access to Gmail. It cannot send, change or delete anything there.</li>
        </ul>
      </Section>
      <Section title="Who can use it">
        <p>Only me. It runs on my own computer, has no sign-up, and is not offered to anyone else.</p>
      </Section>
      <Section title="Privacy">
        <p>
          What it reads, where that goes and how access is removed:{' '}
          <Link href="/cortex-mail/privacy">cortex-mail privacy policy</Link>.
        </p>
      </Section>
    </Shell>
  )
}
