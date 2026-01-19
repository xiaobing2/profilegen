<template>
  <article class="resume max-w-[820px] mx-auto px-10">
    <!-- 顶部彩条 -->
    <div v-if="cfg.showBanner" class="h-2" style="background: var(--primary)" />

    <!-- Header -->
    <header class="px-10 pt-6 pb-4 border-b border-gray-300 flex items-start gap-6">
      <div class="flex-1">
        <div class="flex items-end gap-3">
          <h1 class="font-bold" style="font-size: var(--name-size)">{{ r.basic.name }}</h1>
          <span v-if="cfg.showJobTitle" class="text-[13px] text-gray-600 pb-1">{{ r.intent.title }}</span>
        </div>
        <div class="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-gray-700">
          <Line label="城市" :value="r.basic.city" />
          <Line label="到岗" :value="r.intent.availability" />
          <Line label="电话" :value="r.basic.phone" />
          <Line label="期望" :value="`${r.intent.salary || ''} ${r.intent.location || ''}`.trim()" />
          <Line label="邮箱" :value="r.basic.email" />
          <Line label="性别/出生" :value="`${r.basic.gender || ''} ${r.basic.birth || ''}`.trim()" />
        </div>
      </div>

      <div class="w-24">
        <img v-if="r.basic.avatar" :src="r.basic.avatar" class="w-24 h-24 object-cover rounded border border-gray-300" />
        <div v-else class="w-24 h-24 border border-gray-300 bg-gray-50 text-gray-400 text-xs grid place-items-center">头像</div>
      </div>
    </header>

    <main class="px-10 py-5">
      <Section v-if="r.education.length" title="教育背景">
        <template #body>
          <div v-for="edu in r.education" :key="edu.school+edu.start" class="mb-3">
            <Row :left="`${edu.school} · ${edu.major} · ${edu.degree}`" :right="`${edu.start} - ${edu.end}`" />
            <div class="text-gray-600" v-if="edu.gpa || edu.desc">{{ edu.gpa }} {{ edu.desc }}</div>
          </div>
        </template>
      </Section>

      <Section v-if="r.work.length" title="工作经验" :primary="primary">
        <template #body>
          <div v-for="wk in r.work" :key="wk.company+wk.start" class="mb-3">
            <Row :left="`${wk.company} · ${wk.position}`" :right="`${wk.start} - ${wk.end}`" />
            <ul class="list-disc pl-5 whitespace-pre-line">
              <li v-for="line in wk.desc.split('\n')" :key="line">{{ line }}</li>
            </ul>
          </div>
        </template>
      </Section>

      <Section v-if="r.projects.length" title="项目经验" :primary="primary">
        <template #body>
          <div v-for="p in r.projects" :key="p.name+p.start" class="mb-3">
            <Row :left="`${p.name} · ${p.role}`" :right="`${p.start} - ${p.end}`" />
            <div v-if="p.intro" class="text-gray-700">{{ p.intro }}</div>
            <div class="mt-1">
              <div v-if="p.responsibilities" class="whitespace-pre-line"><strong>职责：</strong>{{ p.responsibilities }}</div>
              <div v-if="p.results" class="whitespace-pre-line"><strong>成果：</strong>{{ p.results }}</div>
            </div>
          </div>
        </template>
      </Section>

      <Section v-if="r.skills.length" title="技能特长" :primary="primary">
        <template #body>
          <div class="flex flex-wrap gap-2">
            <span v-for="s in r.skills" :key="s.name" class="px-2 py-0.5 rounded border border-gray-300" :style="{ borderColor: primary }">
              {{ s.name }}（{{ s.level }}）
            </span>
          </div>
        </template>
      </Section>

      <Section v-if="r.awards.length" title="荣誉证书" :primary="primary">
        <template #body>
          <ul class="list-disc pl-5">
            <li v-for="aw in r.awards" :key="aw.title">{{ aw.date }} · {{ aw.title }} <span v-if="aw.issuer">- {{ aw.issuer }}</span></li>
          </ul>
        </template>
      </Section>

      <Section v-if="r.summary" title="自我评价" :primary="primary">
        <template #body>
          <p class="whitespace-pre-line">{{ r.summary }}</p>
        </template>
      </Section>
    </main>
  </article>
</template>

<script setup lang="ts">
import { type Resume } from '../../models/resume'
import { type UIConfig } from '../../stores/config'

const props = defineProps<{ resume: Resume; config?: UIConfig }>()
const r = props.resume
const cfg = props.config || { showJobTitle: true, showBanner: true } as UIConfig
</script>

<script lang="ts">
import { defineComponent, h } from 'vue'

export const Section = defineComponent({
  name: 'Section',
  props: { title: { type: String, required: true } },
  setup(props, { slots }) {
    return () =>
      h('section', { style: { marginBottom: 'var(--section-gap)' } }, [
        h('div', { class: 'flex items-center gap-2 mb-2' }, [
          h('div', { class: 'h-3 w-1', style: { background: 'var(--primary)' } }),
          h('h2', { class: 'font-semibold text-[13px]' }, props.title),
          h('div', { class: 'flex-1 h-px bg-gray-200' })
        ]),
        slots.body && slots.body()
      ])
  }
})

export const Row = defineComponent({
  name: 'Row',
  props: { left: { type: String, required: true }, right: { type: String, required: true } },
  setup(props) {
    return () => h('div', { class: 'flex justify-between font-medium' }, [
      h('span', props.left),
      h('span', { class: 'text-gray-600' }, props.right)
    ])
  }
})

export const Line = defineComponent({
  name: 'Line',
  props: { label: { type: String, required: true }, value: { type: String, default: '' } },
  setup(props) {
    if (!props.value) return () => null
    return () => h('div', { class: 'flex gap-2' }, [
      h('span', { class: 'text-gray-500' }, `${props.label}：`),
      h('span', props.value)
    ])
  }
})
</script>

