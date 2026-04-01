import { motion } from 'framer-motion'

/** 联系方式：邮箱与社交链接（确保可点击） */
const links: { label: string; href: string; external?: boolean }[] = [
  { label: '邮箱', href: 'mailto:hello@example.com' },
  { label: 'GitHub', href: 'https://github.com', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com', external: true },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 p-8 sm:p-10"
      >
        <h2 className="mb-6 text-2xl font-semibold text-white sm:text-3xl">
          联系方式
        </h2>
        <p className="mb-8 max-w-xl text-white/75">
          欢迎通过邮件或社交平台与我联系。以下链接均可直接点击。
        </p>
        <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          {links.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-white transition hover:border-violet-400/50 hover:bg-white/10"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
