import Link from 'next/link'
import Shell, { Section } from './Shell'

const description = "A private tool that lets Aroan's AI assistant search, read and draft his own email."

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
      lead="A private tool that lets my AI assistant search and read my own email, and write drafts I review and send myself."
    >
      <Section title="What it does">
        <ul>
          <li>Searches my Gmail accounts when I ask it to, or when one of my own reminders needs to check for an email.</li>
          <li>Opens a message and shows its text to the assistant working for me.</li>
          <li>Saves a draft in my mailbox when I ask for one. I review it and send it myself.</li>
          <li>Cannot send, change or delete email in Gmail.</li>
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
