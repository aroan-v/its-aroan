import Link from 'next/link'

// Shared frame for cortex-mail's two public pages. Google's sign-in setup links to them;
// they are not linked from the portfolio and ask search engines not to list them.
export default function Shell({ title, lead, children }) {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 text-white">
      <Link href="/" aria-label="Aroan, portfolio home" className="inline-block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/aroan-logo.svg" alt="" className="h-10 w-auto" />
      </Link>
      <h1 className="mt-12 text-4xl font-semibold text-balance">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-white/80">{lead}</p>
      <div className="mt-12 space-y-10">{children}</div>
    </main>
  )
}

export function Section({ title, children }) {
  return (
    <section>
      <h2 className="text-primary text-xl font-semibold">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-white/80 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  )
}
