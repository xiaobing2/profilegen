export type YearMonth = string // YYYY-MM

export interface BasicInfo {
  name: string
  gender: string
  birth?: YearMonth
  city: string
  phone?: string
  avatar?: string
  email?: string
}

export interface JobIntent {
  title: string
  salary?: string
  location?: string
  availability?: string
}

export interface EduItem {
  school: string
  major: string
  degree: string
  start: YearMonth
  end: YearMonth | '至今'
  gpa?: string
  desc?: string
}

export interface WorkItem {
  company: string
  position: string
  start: YearMonth
  end: YearMonth | '至今'
  desc: string
}

export interface ProjectItem {
  name: string
  role: string
  start: YearMonth
  end: YearMonth | '至今'
  intro?: string
  responsibilities: string
  results?: string
}

export interface SkillItem {
  name: string
  level: '精通' | '熟练' | '一般'
}

export interface AwardItem {
  title: string
  date: YearMonth
  issuer?: string
}

export interface Resume {
  basic: BasicInfo
  intent: JobIntent
  education: EduItem[]
  work: WorkItem[]
  projects: ProjectItem[]
  skills: SkillItem[]
  awards: AwardItem[]
  summary: string
}

export const defaultResume: Resume = {
  basic: {
    name: '全民简历',
    gender: '男',
    birth: '1994-10',
    city: '上海',
    phone: '15088888883',
    email: 'qmjianli@qq.com',
    avatar: ''
  },
  intent: {
    title: '前端开发工程师',
    salary: '12k/月',
    location: '上海',
    availability: '一周内到岗'
  },
  education: [
    {
      school: '全民简历师范大学',
      major: '工商管理',
      degree: '本科',
      start: '2012-09',
      end: '2016-07',
      gpa: 'GPA 3.66/4（专业前5%）',
      desc: '主修课程：基础会计学、统计学、经济法概论、市场营销学、国际贸易等。'
    }
  ],
  work: [
    {
      company: '全民简历科技有限公司',
      position: '行政专员',
      start: '2018-09',
      end: '至今',
      desc: '负责行政人事日常事务，协助跨部门协调；梳理制度流程，提升协作效率。'
    }
  ],
  projects: [
    {
      name: '简历生成器 Web 应用',
      role: '前端负责人',
      start: '2024-05',
      end: '2024-09',
      intro: '在线简历编辑、模板预览、PDF 导出。',
      responsibilities: '搭建 Vue3 + Vite + Tailwind 体系；实现模板渲染与数据持久化。',
      results: '首屏加载优化 30%，导出成功率提升到 99%+' 
    }
  ],
  skills: [
    { name: 'Vue / React', level: '熟练' },
    { name: 'TypeScript', level: '熟练' },
    { name: '工程化 & 性能优化', level: '熟练' }
  ],
  awards: [
    { title: '全国大学生英语竞赛三等奖', date: '2015-06', issuer: '学校/组委会' }
  ],
  summary: '3年前端经验，熟悉 Vue/React 与工程化体系，关注性能与体验，能独立完成需求到上线全流程交付。'
}

// 兼容旧数据：把旧版本 {name,title,summary} 迁移到 v1 结构
export function migrateLegacyResume(raw: any): Resume {
  if (!raw || typeof raw !== 'object') return defaultResume

  // 已是新结构
  if (raw.basic && raw.intent && Array.isArray(raw.education)) {
    return { ...defaultResume, ...raw }
  }

  // 旧结构
  const legacyName = typeof raw.name === 'string' ? raw.name : defaultResume.basic.name
  const legacyTitle = typeof raw.title === 'string' ? raw.title : defaultResume.intent.title
  const legacySummary = typeof raw.summary === 'string' ? raw.summary : defaultResume.summary

  return {
    ...defaultResume,
    basic: { ...defaultResume.basic, name: legacyName },
    intent: { ...defaultResume.intent, title: legacyTitle },
    summary: legacySummary
  }
}

