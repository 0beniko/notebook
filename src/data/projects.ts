/** 单个项目卡片所需字段 */
export interface Project {
  id: string
  title: string
  /** 项目截图 URL（演示用占位图，可替换为真实截图） */
  image: string
  description: string
  /** 技术栈标签 */
  stack: string[]
  /** 项目外链 */
  url: string
}

/** 项目列表，使用数组便于维护 */
export const projects: Project[] = [
  {
    id: '1',
    title: '示例项目 A',
    image: 'https://picsum.photos/seed/portfolio-a/800/450',
    description: '简洁的个人作品集展示，支持深色主题与响应式布局。',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    url: 'https://github.com',
  },
  {
    id: '2',
    title: '示例项目 B',
    image: 'https://picsum.photos/seed/portfolio-b/800/450',
    description: '任务管理与备忘类应用界面原型。',
    stack: ['Vite', 'Framer Motion'],
    url: 'https://github.com',
  },
]
