import { motion } from 'framer-motion'
import { skills } from '../data/skills'

/** 关于我：介绍与技能列表 */
export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-6 text-2xl font-semibold text-white sm:text-3xl">
          关于我
        </h2>
        <p className="mb-10 max-w-2xl leading-relaxed text-white/75">
          我是一名全栈方向的开发者，热爱清晰架构与细腻交互。以下是我目前主要使用的技术栈，会持续更新。
        </p>
        <ul className="flex flex-wrap gap-3">
          {skills.map((name) => (
            <li
              key={name}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90"
            >
              {name}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
