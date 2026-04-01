import { motion } from 'framer-motion'

/** Hero 区块展示用配置（便于复用与替换文案） */
export interface HeroProps {
  /** 主标题 */
  title?: string
  /** 简介段落 */
  description?: string
  /** 头像图片地址；不传则显示首字母占位 */
  avatarSrc?: string
  avatarAlt?: string
}

const defaultTitle = '你好，我是开发者'
const defaultDescription =
  '专注于构建简洁、可访问的 Web 体验。这里是我的个人作品集，展示项目与技能。'

/** 首页 Hero：大标题、简介、头像；深色主题 + Tailwind 渐变 */
export function Hero({
  title = defaultTitle,
  description = defaultDescription,
  avatarSrc,
  avatarAlt = '头像',
}: HeroProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0a0a0a] text-[#ffffff]"
    >
      {/* 背景柔光：深色底上的渐变光晕，不抢内容 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.18),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[min(480px,70vw)] w-[min(480px,70vw)] -translate-y-1/2 translate-x-1/4 rounded-full bg-gradient-to-br from-fuchsia-600/20 to-violet-600/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 py-16 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-12 sm:py-24 sm:text-left">
        <motion.div
          className="max-w-xl space-y-5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-transparent bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text">
            Portfolio
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              {title}
            </span>
          </h1>
          <p className="text-lg leading-relaxed text-white/75 sm:text-xl">
            {description}
          </p>
        </motion.div>

        <motion.div
          className="shrink-0"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
        >
          <div
            className="relative rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 p-[3px] shadow-xl shadow-violet-500/25 sm:p-1"
            role="img"
            aria-label={avatarAlt}
          >
            <div className="overflow-hidden rounded-full bg-[#0a0a0a] p-1">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={avatarAlt}
                  width={176}
                  height={176}
                  loading="eager"
                  decoding="async"
                  className="h-36 w-36 rounded-full object-cover sm:h-44 sm:w-44"
                />
              ) : (
                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#141414] text-4xl font-semibold text-white/90 sm:h-44 sm:w-44">
                  Dev
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
