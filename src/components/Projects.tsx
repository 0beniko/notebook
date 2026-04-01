import { motion } from 'framer-motion'
import {
  projects as defaultProjects,
  type Project,
} from '../data/projects'

export interface ProjectsProps {
  /** 项目列表；默认读取 `data/projects.ts` */
  items?: Project[]
}

/**
 * 项目展示：网格卡片，每张包含截图、标题、描述与技术栈标签。
 * 图片使用懒加载（agents.md）。
 */
export function Projects({ items = defaultProjects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-[#0a0a0a] px-4 py-16 text-[#ffffff] sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-2 text-2xl font-semibold sm:text-3xl">
            <span className="bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
              项目展示
            </span>
          </h2>
          <p className="mb-10 max-w-2xl text-sm text-white/60 sm:text-base">
            每个项目包含截图预览、说明与技术栈，点击卡片可跳转详情或仓库。
          </p>

          <ul className="grid gap-8 sm:grid-cols-2">
            {items.map((p, i) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-violet-500/30 hover:bg-white/[0.05]">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
                  >
                    {/* 项目截图 */}
                    <div className="relative aspect-video w-full overflow-hidden bg-white/5">
                      <img
                        src={p.image}
                        alt={`${p.title} 截图`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="space-y-3 p-5 text-left">
                      {/* 标题 */}
                      <h3 className="text-lg font-semibold text-white group-hover:text-violet-200">
                        {p.title}
                      </h3>
                      {/* 描述 */}
                      <p className="text-sm leading-relaxed text-white/70">
                        {p.description}
                      </p>
                      {/* 技术栈标签 */}
                      <ul className="flex flex-wrap gap-2 pt-1" aria-label="技术栈">
                        {p.stack.map((tag) => (
                          <li key={tag}>
                            <span className="inline-block rounded-md border border-violet-500/25 bg-gradient-to-r from-violet-500/15 to-fuchsia-500/10 px-2.5 py-1 text-xs font-medium text-violet-200/95">
                              {tag}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <span className="inline-block pt-1 text-sm font-medium text-fuchsia-400/90">
                        查看项目 →
                      </span>
                    </div>
                  </a>
                </article>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
