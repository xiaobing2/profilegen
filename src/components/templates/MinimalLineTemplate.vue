<template>
  <article class="resume max-w-[820px] mx-auto px-8 py-6">
    <!-- Header -->
    <header class="pb-3 mb-4 border-b border-gray-300 flex items-start gap-4">
      <div class="flex-1 text-center">
        <h1 class="font-bold tracking-wide" style="font-size: var(--name-size)">{{ r.basic.name }}</h1>
        <div v-if="cfg.showJobTitle" class="text-[13px] text-gray-600">{{ r.intent.title }}</div>
        <div class="flex justify-center gap-6 text-[11px] text-gray-500 mt-1">
          <span v-if="r.basic.city">{{ r.basic.city }}</span>
          <span v-if="r.basic.phone">{{ r.basic.phone }}</span>
          <span v-if="r.basic.email">{{ r.basic.email }}</span>
        </div>
      </div>

      <div class="w-20">
        <img v-if="r.basic.avatar" :src="r.basic.avatar" alt="avatar" class="w-20 h-20 object-cover rounded border border-gray-300" />
        <div v-else class="w-20 h-20 border border-gray-300 bg-gray-50 text-gray-400 text-xs grid place-items-center">头像</div>
      </div>
    </header>

    <Section v-if="r.education.length" title="教育背景">
      <template #body>
        <div v-for="edu in r.education" :key="edu.school + edu.start" class="mb-3">
          <Row :left="`${edu.school} · ${edu.major} · ${edu.degree}`" :right="formatYM(edu.start) + ' - ' + formatYM(String(edu.end))" />
          <div class="text-[11px] text-gray-600" v-if="edu.gpa || edu.desc">{{ edu.gpa }} {{ edu.desc }}</div>
        </div>
      </template>
    </Section>

    <Section v-if="r.work.length" title="工作经验">
      <template #body>
        <div v-for="wk in r.work" :key="wk.company + wk.start" class="mb-3">
          <Row :left="`${wk.company} · ${wk.position}`" :right="formatYM(wk.start) + ' - ' + formatYM(String(wk.end))" />
          <ul class="list-disc pl-5 text-[11px] text-gray-700 whitespace-pre-line mt-1">
            <li v-for="line in wk.desc.split('\n')" :key="line">{{ line }}</li>
          </ul>
        </div>
      </template>
    </Section>

    <Section v-if="r.projects.length" title="项目经验">
      <template #body>
        <div v-for="p in r.projects" :key="p.name + p.start" class="mb-3">
          <Row :left="`${p.name} · ${p.role}`" :right="formatYM(p.start) + ' - ' + formatYM(String(p.end))" />
          <div v-if="p.intro" class="text-[11px] text-gray-700 mt-1">{{ p.intro }}</div>
          <div v-if="p.responsibilities" class="text-[11px] text-gray-700 whitespace-pre-line mt-1"><strong>职责：</strong>{{ p.responsibilities }}</div>
          <div v-if="p.results" class="text-[11px] text-gray-700 whitespace-pre-line mt-1"><strong>成果：</strong>{{ p.results }}</div>
        </div>
      </template>
    </Section>

    <Section v-if="r.skills.length" title="技能特长">
      <template #body>
        <div class="flex flex-wrap gap-2 text-[11px]">
          <span v-for="s in r.skills" :key="s.name" class="px-2 py-0.5 rounded border border-gray-200 bg-gray-50">
            {{ s.name }}（{{ s.level }}）
          </span>
        </div>
      </template>
    </Section>

    <Section v-if="r.awards.length" title="荣誉证书">
      <template #body>
        <ul class="list-disc pl-5 text-[11px] text-gray-700">
          <li v-for="aw in r.awards" :key="aw.title">{{ formatYM(aw.date) }} · {{ aw.title }} <span v-if="aw.issuer">- {{ aw.issuer }}</span></li>
        </ul>
      </template>
    </Section>

    <Section v-if="r.summary" title="自我评价">
      <template #body>
        <p class="text-[11px] text-gray-700 whitespace-pre-line">{{ r.summary }}</p>
      </template>
    </Section>
  </article>
</template>

<script setup lang="ts">
import { type Resume } from '../../models/resume'
import { type UIConfig } from '../../stores/config'

const props = defineProps<{ resume: Resume; config?: UIConfig }>()
const r = props.resume
const cfg = props.config || { showJobTitle: true, showBanner: true } as UIConfig

function formatYM(v: string) {
  if (!v) return ''
  if (v === '至今') return v
  return v.replace(/-/g, '.')
}
</script>

<script lang="ts">
import { defineComponent, h } from 'vue'

export const Section = defineComponent({
  name: 'Section',
  props: { title: { type: String, required: true } },
  setup(props, { slots }) {
    return () =>
      h('section', { style: { marginBottom: 'var(--section-gap)' } }, [
        h('div', { class: 'section-title-bar' }, [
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
    return () =>
      h('div', { class: 'flex justify-between font-medium text-[12px]' }, [
        h('span', props.left),
        h('span', { class: 'text-gray-600' }, props.right)
      ])
  }
})
</script>
