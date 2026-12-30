import Link from 'next/link'
import Shell, { Section } from '../Shell'

const description = 'What cortex-mail reads from Gmail, where it goes and how access is removed.'

export const metadata = {
  title: 'cortex-mail privacy policy',
  description,
  robots: { index: false, follow: false },
  openGraph: { title: 'cortex-mail privacy policy', description, url: '/cortex-mail/privacy' },
  twitter: { card: 'summary', title: 'cortex-mail privacy policy', description },
}

export default function CortexMailPrivacy() {
  return (
    <Shell
      title="cortex-mail privacy policy"
      lead="cortex-mail is a private tool I use to search, read and draft my own email. Last updated 30 December 2026."
    >
      <Section title="What it accesses">
        <p>
          It can read the messages, labels and attachment names in the Gmail accounts I sign in
          to it, plus the account&apos;s email address to confirm the right one was picked. It can also create drafts. It has no
          permission to send, change or delete email.
        </p>
      </Section>
      <Section title="How it is used">
        <p>Only to answer my own requests and run my own reminders. It is never used for advertising and never sold.</p>
      </Section>
      <Section title="Where it goes">
        <ul>
          <li>The tool runs on my own computer and does not keep its own copy of my email.</li>
          <li>
            Search results and messages it opens are passed to the AI assistant I use, Claude by Anthropic, so it can answer
            me. They stay in that assistant&apos;s conversation history.
          </li>
          <li>Nothing is shared with anyone else, unless the law requires it.</li>
        </ul>
      </Section>
      <Section title="How it is protected">
        <p>
          Each account&apos;s sign-in key is stored in a private folder on my computer. It is not kept with the code or on a
          server. The tool never sees a Google password.
        </p>
      </Section>
      <Section title="Removing access">
        <p>
          Access can be removed at any time on Google&apos;s{' '}
          <a href="https://myaccount.google.com/connections">connected apps page</a>. The key stops working within about an hour.
        </p>
      </Section>
      <Section title="Google user data">
        <p>
          cortex-mail&apos;s use of information received from Google APIs follows the{' '}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>,
          including the Limited Use requirements.
        </p>
      </Section>
      <Section title="Contact">
        <p>
          Questions: <a href="https://github.com/aroan-v">github.com/aroan-v</a>. About the tool:{' '}
          <Link href="/cortex-mail">cortex-mail</Link>.
        </p>
      </Section>
    </Shell>
  )
}
