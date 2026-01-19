<template>
  <MainLayout>
    <ConfigPanel v-if="showCfg" :activeTab="activeCfgTab" @close="showCfg = false" />
    <div class="max-w-7xl mx-auto px-4 py-6 grid lg:grid-cols-12 gap-6">
      <!-- 主预览区 -->
      <section class="lg:col-span-8 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <!-- 顶部工具栏 -->
        <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-800">
          <div class="flex items-center gap-4 flex-wrap">
            <!-- 间距设置 -->
            <ToolbarIconButton @click="activeCfgTab='spacing'; showCfg=true" icon="☰" label="间距设置" />
            <!-- 字体/语言 -->
            <ToolbarIconButton @click="activeCfgTab='font'; showCfg=true" icon="T" label="字体/语言" />
            <!-- 皮肤设置 -->
            <ToolbarIconButton @click="activeCfgTab='skin'; showCfg=true" icon="👕" label="皮肤设置" />
            <!-- 标题设置 -->
            <ToolbarIconButton @click="activeCfgTab='title'; showCfg=true" icon="H" label="标题设置" />
            <!-- 封面设置 -->
            <ToolbarIconButton @click="activeCfgTab='cover'; showCfg=true" icon="📖" label="封面设置" />
            <!-- 自荐信 -->
            <ToolbarIconButton @click="noop" icon="✉" label="自荐信" />
            <!-- 更换模板 -->
            <ToolbarIconButton @click="goChangeTemplate" icon="📄" label="更换模板" />
            <!-- 模板选择下拉 -->
            <select v-model="tplId" class="input w-32 text-xs ml-2">
              <option value="minimal">极简线条</option>
              <option value="modern">现代单栏</option>
              <option value="classic">经典分栏</option>
              <option value="sidebar">深蓝侧栏</option>
              <option value="bannerBlock">横条块状</option>
              <option value="bannerTimeline">横条时间线</option>
            </select>
            <!-- 下载 -->
            <div class="ml-auto">
              <ToolbarIconButton @click="noop" icon="☁⬇" label="下载" />
            </div>
          </div>
        </div>

        <!-- 预览画布 -->
        <div class="p-6 bg-slate-700/70 dark:bg-slate-900/70 min-h-[70vh] flex justify-center">
          <div class="w-full max-w-[820px]">
            <div class="bg-white text-gray-900 rounded shadow border border-gray-200 overflow-hidden">
              <component :is="templates[tplId]" :resume="resume" :config="configStore.config" />
            </div>
          </div>
        </div>
      </section>

      <!-- 右侧助手区 -->
      <aside class="lg:col-span-4 space-y-6">
        <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-800 font-semibold">简历助手，写简历更容易！</div>
          <div class="p-4 grid grid-cols-3 gap-2">
            <button class="px-3 py-2 rounded bg-orange-500 text-white text-sm" @click="noop">AI 代写简历</button>
            <button class="px-3 py-2 rounded bg-emerald-500 text-white text-sm" @click="noop">简历诊断</button>
            <button class="px-3 py-2 rounded bg-teal-500 text-white text-sm disabled:opacity-50" @click="optimizeSummary" :disabled="!apiKey || optimizing">{{ optimizing ? '优化中' : '优化简历' }}</button>
          </div>

          <div class="px-4 pb-4">
            <div class="text-xs text-gray-500 mb-2">DashScope API Key（仅本地保存）</div>
            <input v-model="apiKey" type="password" class="w-full rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800" placeholder="填写后可使用优化" />
            <div v-if="error" class="text-xs text-red-500 mt-2">{{ error }}</div>
          </div>

          <div class="border-t border-gray-200 dark:border-gray-800">
            <div class="px-4 py-3 flex items-center justify-between">
              <div class="font-semibold">常见问题</div>
              <div class="text-xs text-orange-500">1分钟教学视频</div>
            </div>
            <ul class="px-4 pb-4 text-sm text-gray-600 dark:text-gray-300 space-y-2">
              <li class="cursor-pointer hover:text-emerald-600" @click="noop">简历怎么保存？</li>
              <li class="cursor-pointer hover:text-emerald-600" @click="noop">怎么导出/下载简历？</li>
              <li class="cursor-pointer hover:text-emerald-600" @click="noop">怎么隐藏不需要的模块？</li>
              <li class="cursor-pointer hover:text-emerald-600" @click="noop">模块顺序怎么调整？</li>
            </ul>
          </div>
        </div>
      </aside>

      <!-- 底部分步骤表单 -->
      <section class="lg:col-span-12 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-800 flex items-center gap-2 overflow-x-auto">
          <button
            v-for="s in steps"
            :key="s.id"
            class="px-3 py-1.5 rounded-full text-sm whitespace-nowrap"
            :class="activeStep===s.id ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'"
            @click="activeStep=s.id"
          >
            {{ s.name }}
          </button>
        </div>

        <div class="p-4">
          <!-- 基本信息 -->
          <div v-if="activeStep==='basic'" class="grid md:grid-cols-3 gap-4">
            <Field label="姓名"><input v-model="resume.basic.name" class="input" /></Field>
            <Field label="性别"><select v-model="resume.basic.gender" class="input"><option>男</option><option>女</option><option>保密</option></select></Field>
            <Field label="出生年月"><input v-model="resume.basic.birth" placeholder="YYYY-MM" class="input" /></Field>
            <Field label="所在城市"><input v-model="resume.basic.city" class="input" /></Field>
            <Field label="联系电话"><input v-model="resume.basic.phone" class="input" /></Field>
            <Field label="头像链接"><input v-model="resume.basic.avatar" placeholder="https://..." class="input" /></Field>
            <Field label="上传 PNG">
              <div class="flex items-center gap-2">
                <button type="button" class="px-3 py-1.5 rounded bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-xs" @click="openFile">选择文件</button>
                <span class="text-xs text-gray-500" v-if="fileName">{{ fileName }}</span>
                <input ref="fileInput" type="file" accept="image/png,image/jpeg" class="hidden" @change="handleFile" />
              </div>
            </Field>
            <div class="md:col-span-3 flex items-center gap-4" v-if="resume.basic.avatar">
              <img :src="resume.basic.avatar" class="w-16 h-16 object-cover rounded border" />
              <button type="button" class="text-xs text-red-600" @click="resume.basic.avatar=''">移除头像</button>
            </div>
            <Field label="联系邮箱"><input v-model="resume.basic.email" class="input" /></Field>
          </div>

          <!-- 求职意向 -->
          <div v-else-if="activeStep==='job'" class="grid md:grid-cols-2 gap-4">
            <Field label="目标岗位"><input v-model="resume.intent.title" class="input" /></Field>
            <Field label="期望薪资"><input v-model="resume.intent.salary" class="input" /></Field>
            <Field label="期望地点"><input v-model="resume.intent.location" class="input" /></Field>
            <Field label="到岗时间"><input v-model="resume.intent.availability" class="input" /></Field>
          </div>

          <!-- 教育背景 -->
          <div v-else-if="activeStep==='edu'">
            <ListEditor
              v-model="resume.education"
              title="教育背景"
              :create="createEdu"
              :itemTitle="(it) => `${it.school} · ${it.degree}`"
            >
              <template #item="{ item }">
                <div class="grid md:grid-cols-2 gap-3">
                  <Field label="学校"><input v-model="item.school" class="input" /></Field>
                  <Field label="专业"><input v-model="item.major" class="input" /></Field>
                  <Field label="学历"><input v-model="item.degree" class="input" /></Field>
                  <Field label="GPA"><input v-model="item.gpa" class="input" /></Field>
                  <Field label="开始时间"><input v-model="item.start" placeholder="YYYY-MM" class="input" /></Field>
                  <Field label="结束时间"><input v-model="item.end" placeholder="YYYY-MM / 至今" class="input" /></Field>
                  <Field class="md:col-span-2" label="描述"><textarea v-model="item.desc" rows="3" class="input" /></Field>
                </div>
              </template>
            </ListEditor>
          </div>

          <!-- 工作经验 -->
          <div v-else-if="activeStep==='work'">
            <ListEditor
              v-model="resume.work"
              title="工作经验"
              :create="createWork"
              :itemTitle="(it) => `${it.company} · ${it.position}`"
            >
              <template #item="{ item }">
                <div class="grid md:grid-cols-2 gap-3">
                  <Field label="公司"><input v-model="item.company" class="input" /></Field>
                  <Field label="职位"><input v-model="item.position" class="input" /></Field>
                  <Field label="开始时间"><input v-model="item.start" placeholder="YYYY-MM" class="input" /></Field>
                  <Field label="结束时间"><input v-model="item.end" placeholder="YYYY-MM / 至今" class="input" /></Field>
                  <Field class="md:col-span-2" label="工作内容/业绩"><textarea v-model="item.desc" rows="4" class="input" /></Field>
                </div>
              </template>
            </ListEditor>
          </div>

          <!-- 项目经验 -->
          <div v-else-if="activeStep==='project'">
            <ListEditor
              v-model="resume.projects"
              title="项目经验"
              :create="createProject"
              :itemTitle="(it) => it.name"
            >
              <template #item="{ item }">
                <div class="grid md:grid-cols-2 gap-3">
                  <Field label="项目名称"><input v-model="item.name" class="input" /></Field>
                  <Field label="担任角色"><input v-model="item.role" class="input" /></Field>
                  <Field label="开始时间"><input v-model="item.start" placeholder="YYYY-MM" class="input" /></Field>
                  <Field label="结束时间"><input v-model="item.end" placeholder="YYYY-MM / 至今" class="input" /></Field>
                  <Field class="md:col-span-2" label="项目简介"><textarea v-model="item.intro" rows="2" class="input" /></Field>
                  <Field class="md:col-span-2" label="职责"><textarea v-model="item.responsibilities" rows="3" class="input" /></Field>
                  <Field class="md:col-span-2" label="成果"><textarea v-model="item.results" rows="3" class="input" /></Field>
                </div>
              </template>
            </ListEditor>
          </div>

          <!-- 技能特长 -->
          <div v-else-if="activeStep==='skill'">
            <ListEditor
              v-model="resume.skills"
              title="技能特长"
              :create="createSkill"
              :itemTitle="(it) => `${it.name}（${it.level}）`"
            >
              <template #item="{ item }">
                <div class="grid md:grid-cols-2 gap-3">
                  <Field label="技能"><input v-model="item.name" class="input" /></Field>
                  <Field label="熟练度">
                    <select v-model="item.level" class="input">
                      <option value="精通">精通</option>
                      <option value="熟练">熟练</option>
                      <option value="一般">一般</option>
                    </select>
                  </Field>
                </div>
              </template>
            </ListEditor>
          </div>

          <!-- 荣誉证书 -->
          <div v-else-if="activeStep==='award'">
            <ListEditor
              v-model="resume.awards"
              title="荣誉证书"
              :create="createAward"
              :itemTitle="(it) => it.title"
            >
              <template #item="{ item }">
                <div class="grid md:grid-cols-2 gap-3">
                  <Field label="名称"><input v-model="item.title" class="input" /></Field>
                  <Field label="时间"><input v-model="item.date" placeholder="YYYY-MM" class="input" /></Field>
                  <Field class="md:col-span-2" label="颁发方"><input v-model="item.issuer" class="input" /></Field>
                </div>
              </template>
            </ListEditor>
          </div>

          <!-- 自我评价 -->
          <div v-else-if="activeStep==='self'" class="space-y-3">
            <Field label="自我评价">
              <textarea v-model="resume.summary" rows="6" class="input" />
            </Field>
            <div class="text-xs text-gray-500">建议包含：个人优势/职业目标/关键成果（最好量化）。</div>
          </div>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { computed, ref, watch, defineComponent, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import ConfigPanel from '../components/ConfigPanel.vue'
import MinimalLineTemplate from '../components/templates/MinimalLineTemplate.vue'
import ModernTemplate from '../components/templates/ModernTemplate.vue'
import ClassicColumnTemplate from '../components/templates/ClassicColumnTemplate.vue'
import LeftSidebarTemplate from '../components/templates/LeftSidebarTemplate.vue'
import BannerBlockTemplate from '../components/templates/BannerBlockTemplate.vue'
import BannerTimelineTemplate from '../components/templates/BannerTimelineTemplate.vue'
import ListEditor from '../components/ListEditor.vue'
import { useConfigStore } from '../stores/config'
import {
  defaultResume,
  migrateLegacyResume,
  type Resume,
  type EduItem,
  type WorkItem,
  type ProjectItem,
  type SkillItem,
  type AwardItem
} from '../models/resume'

const route = useRoute()
const router = useRouter()
const id = computed(() => route.params.id as string)

const STORAGE_KEY = 'resume_v1'
const legacy = localStorage.getItem('resume')
const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || (legacy ? JSON.parse(legacy) : null)

const resume = ref<Resume>(migrateLegacyResume(raw))
watch(resume, (v) => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)), { deep: true })

const apiKey = ref(localStorage.getItem('apiKey') || '')
watch(apiKey, (k) => localStorage.setItem('apiKey', k))

const error = ref('')
const fileInput = ref<HTMLInputElement | null>(null)
const fileName = ref('')
const optimizing = ref(false)
const showCfg = ref(false)
const activeCfgTab = ref<'spacing' | 'font' | 'skin' | 'title' | 'cover' | 'letter'>('spacing')

const configStore = useConfigStore()

const templates = {
  minimal: MinimalLineTemplate,
  modern: ModernTemplate,
  classic: ClassicColumnTemplate,
  sidebar: LeftSidebarTemplate,
  bannerBlock: BannerBlockTemplate,
  bannerTimeline: BannerTimelineTemplate
} as const

const tplId = ref<'minimal' | 'modern' | 'classic' | 'sidebar' | 'bannerBlock' | 'bannerTimeline'>('minimal')

const steps = [
  { id: 'basic', name: '基本信息' },
  { id: 'job', name: '求职意向' },
  { id: 'edu', name: '教育背景' },
  { id: 'work', name: '工作经验' },
  { id: 'project', name: '项目经验' },
  { id: 'skill', name: '技能特长' },
  { id: 'award', name: '荣誉证书' },
  { id: 'self', name: '自我评价' }
] as const

const activeStep = ref<(typeof steps)[number]['id']>('basic')

function noop() {}
function goChangeTemplate() {
  router.push('/')
}

function openFile() {
  fileInput.value?.click()
}

async function handleFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  fileName.value = file.name
  if (!/^image\/(png|jpeg)$/.test(file.type)) {
    error.value = '仅支持 PNG/JPG 图片'
    return
  }
  if (file.size > 2 * 1024 * 1024) {
    error.value = '图片过大（最大 2MB）'
    return
  }

  const base64 = await readAsDataURL(file)
  resume.value.basic.avatar = base64

  input.value = ''
}

function readAsDataURL(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

function createEdu(): EduItem {
  return {
    school: '',
    major: '',
    degree: '本科',
    start: '2020-09',
    end: '2024-06',
    gpa: '',
    desc: ''
  }
}

function createWork(): WorkItem {
  return {
    company: '',
    position: '',
    start: '2023-01',
    end: '至今',
    desc: ''
  }
}

function createProject(): ProjectItem {
  return {
    name: '',
    role: '',
    start: '2023-01',
    end: '至今',
    intro: '',
    responsibilities: '',
    results: ''
  }
}

function createSkill(): SkillItem {
  return {
    name: '',
    level: '熟练'
  }
}

function createAward(): AwardItem {
  return {
    title: '',
    date: '2024-01',
    issuer: ''
  }
}

async function optimizeSummary() {
  error.value = ''
  optimizing.value = true
  try {
    const res = await fetch('/api/ai-proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `你是资深 HR 简历教练。请优化以下中文简历自我评价/个人简介，使其更职业化、突出亮点并带量化表达，不超过120字：\n\n${resume.value.summary}`,
        apiKey: apiKey.value
      })
    })
    if (!res.ok) throw new Error(await res.text())
    const data = await res.json()
    const text = data?.output?.text || data?.output?.choices?.[0]?.message?.content || data?.output?.choices?.[0]?.text
    if (text) resume.value.summary = String(text).trim()
  } catch (e: any) {
    error.value = e.message
  } finally {
    optimizing.value = false
  }
}

const ToolbarIconButton = defineComponent({
  name: 'ToolbarIconButton',
  props: {
    icon: { type: String, required: true },
    label: { type: String, required: true }
  },
  emits: ['click'],
  setup(props, { emit }) {
    return () =>
      h(
        'button',
        {
          type: 'button',
          class: 'flex flex-col items-center gap-1 hover:opacity-80 transition cursor-pointer group',
          onClick: () => emit('click')
        },
        [
          h('div', {
            class: 'w-10 h-10 rounded-lg bg-teal-500 text-white flex items-center justify-center text-base font-semibold shadow-sm group-hover:bg-teal-600'
          }, props.icon),
          h('span', {
            class: 'text-xs text-teal-600 dark:text-teal-400 whitespace-nowrap'
          }, props.label)
        ]
      )
  }
})

const Field = defineComponent({
  name: 'Field',
  props: { label: { type: String, required: true } },
  setup(props, { slots }) {
    return () =>
      h('label', { class: 'block' }, [
        h('div', { class: 'text-sm font-medium mb-1' }, props.label),
        ...(slots.default ? slots.default() : [])
      ])
  }
})
</script>

<style scoped>
.input {
  @apply w-full rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm;
}
</style>
