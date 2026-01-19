<template>
  <article class="resume max-w-[820px] mx-auto bg-white text-[12px] leading-[1.45]">
    <!-- Header bar -->
    <header v-if="cfg.showBanner" class="text-white px-8 py-4 flex items-center gap-6" style="background: var(--primary)">
      <div class="flex-1">
        <h1 class="text-[22px] font-bold tracking-wide">{{ r.basic.name }}</h1>
        <p class="text-[12px] mt-1">{{ r.intent.title }}</p>
      </div>
      <img v-if="r.basic.avatar" :src="r.basic.avatar" class="w-20 h-20 object-cover rounded border border-white/40" />
      <div v-else class="w-20 h-20 border border-white/40 grid place-items-center text-xs">头像</div>
    </header>

    <Section v-if="r.basic.city || r.basic.phone || r.basic.email" title="基本信息">
      <template #body>
        <p class="flex gap-6 text-[11px] text-gray-700">
          <span v-if="r.basic.city">🏠 {{ r.basic.city }}</span>
          <span v-if="r.basic.phone">📞 {{ r.basic.phone }}</span>
          <span v-if="r.basic.email">✉️ {{ r.basic.email }}</span>
        </p>
      </template>
    </Section>

    <Section v-if="r.intent.title" title="求职意向">
      <template #body>
        <p class="text-[11px]">{{ r.intent.title }} ｜ {{ r.intent.salary }} ｜ {{ r.intent.location }}</p>
      </template>
    </Section>

    <Section v-if="r.education.length" title="教育背景">
      <template #body>
        <div v-for="e in r.education" :key="e.school+e.start" class="mb-2">
          <Row :left="`${e.school} · ${e.major} · ${e.degree}`" :right="`${e.start} - ${e.end}`" />
          <p class="text-[11px] text-gray-700" v-if="e.gpa || e.desc">{{ e.gpa }} {{ e.desc }}</p>
        </div>
      </template>
    </Section>

    <Section v-if="r.work.length" title="工作经验">
      <template #body>
        <div v-for="w in r.work" :key="w.company+w.start" class="mb-2">
          <Row :left="`${w.company} · ${w.position}`" :right="`${w.start} - ${w.end}`" />
          <ul class="list-disc pl-5 whitespace-pre-line text-[11px]">
            <li v-for="line in w.desc.split('\n')" :key="line">{{ line }}</li>
          </ul>
        </div>
      </template>
    </Section>

    <Section v-if="r.projects.length" title="项目经验">
      <template #body>
        <div v-for="p in r.projects" :key="p.name+p.start" class="mb-2">
          <Row :left="`${p.name} · ${p.role}`" :right="`${p.start} - ${p.end}`" />
          <p class="text-[11px]" v-if="p.intro">{{ p.intro }}</p>
          <p class="text-[11px] whitespace-pre-line" v-if="p.responsibilities"><strong>职责：</strong>{{ p.responsibilities }}</p>
          <p class="text-[11px] whitespace-pre-line" v-if="p.results"><strong>成果：</strong>{{ p.results }}</p>
        </div>
      </template>
    </Section>

    <Section v-if="r.skills.length" title="技能特长">
      <template #body>
        <div class="flex flex-wrap gap-2 text-[11px]">
          <span v-for="s in r.skills" :key="s.name" class="px-2 py-0.5 border border-gray-300 rounded">{{ s.name }}（{{ s.level }}）</span>
        </div>
      </template>
    </Section>

    <Section v-if="r.awards.length" title="荣誉证书">
      <template #body>
        <ul class="list-disc pl-5 text-[11px] text-gray-700">
          <li v-for="aw in r.awards" :key="aw.title">{{ aw.date }} · {{ aw.title }}</li>
        </ul>
      </template>
    </Section>

    <Section v-if="r.summary" title="自我评价">
      <template #body><p class="whitespace-pre-line text-[11px]">{{ r.summary }}</p></template>
    </Section>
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
    return () => h('section', { class: 'mb-4' }, [
      h('h2', { class: 'bg-[#0e5aa7] text-white px-2 py-1 text-[12px] font-semibold' }, props.title),
      h('div', { class: 'p-3 border border-[#0e5aa7]/20' }, slots.body && slots.body())
    ])
  }
})

export const Row = defineComponent({
  name: 'Row',
  props: { left: { type: String, required: true }, right: { type: String, required: true } },
  setup(props) {
    return () => h('div', { class: 'flex justify-between font-medium text-[12px]' }, [
      h('span', props.left),
      h('span', { class: 'text-gray-600' }, props.right)
    ])
  }
})
</script>

