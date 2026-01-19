<template>
  <article class="resume max-w-[820px] mx-auto grid grid-cols-[260px_1fr]">
    <!-- 左侧深蓝栏 -->
    <aside class="bg-[#1e3a8a] text-white p-6 space-y-4">
      <div class="w-28 mx-auto">
        <img v-if="r.basic.avatar" :src="r.basic.avatar" class="w-28 h-28 object-cover rounded-full border" />
        <div v-else class="w-28 h-28 rounded-full border border-white/40 grid place-items-center text-xs text-white/70">头像</div>
      </div>

      <div class="text-center space-y-1">
        <h1 class="font-bold" style="font-size: var(--name-size)">{{ r.basic.name }}</h1>
        <p v-if="cfg.showJobTitle" class="text-[11px]">{{ r.intent.title }}</p>
      </div>

      <section>
        <h2 class="side-title">基本信息</h2>
        <ul class="space-y-1 text-[11px]">
          <li v-if="r.basic.city">🏠 {{ r.basic.city }}</li>
          <li v-if="r.basic.phone">📞 {{ r.basic.phone }}</li>
          <li v-if="r.basic.email">✉️ {{ r.basic.email }}</li>
        </ul>
      </section>

      <section v-if="r.skills.length">
        <h2 class="side-title">技能</h2>
        <ul class="flex flex-wrap gap-1 text-[11px]">
          <li v-for="s in r.skills" :key="s.name" class="border border-white/40 px-2 py-0.5 rounded">{{ s.name }}</li>
        </ul>
      </section>
    </aside>

    <!-- 右侧内容 -->
    <div class="p-8 space-y-4">
      <Section v-if="r.education.length" title="教育背景">
        <template #body>
          <div v-for="e in r.education" :key="e.school+e.start" class="mb-2">
            <Row :left="`${e.school} · ${e.major} · ${e.degree}`" :right="`${e.start} - ${e.end}`" />
            <div class="text-gray-700" v-if="e.gpa || e.desc">{{ e.gpa }} {{ e.desc }}</div>
          </div>
        </template>
      </Section>

      <Section v-if="r.work.length" title="工作经验">
        <template #body>
          <div v-for="w in r.work" :key="w.company+w.start" class="mb-2">
            <Row :left="`${w.company} · ${w.position}`" :right="`${w.start} - ${w.end}`" />
            <ul class="list-disc pl-5 whitespace-pre-line">
              <li v-for="line in w.desc.split('\n')" :key="line">{{ line }}</li>
            </ul>
          </div>
        </template>
      </Section>

      <Section v-if="r.projects.length" title="项目经验">
        <template #body>
          <div v-for="p in r.projects" :key="p.name+p.start" class="mb-2">
            <Row :left="`${p.name} · ${p.role}`" :right="`${p.start} - ${p.end}`" />
            <div class="text-gray-700" v-if="p.intro">{{ p.intro }}</div>
            <div class="whitespace-pre-line" v-if="p.responsibilities"><strong>职责：</strong>{{ p.responsibilities }}</div>
            <div class="whitespace-pre-line" v-if="p.results"><strong>成果：</strong>{{ p.results }}</div>
          </div>
        </template>
      </Section>

      <Section v-if="r.awards.length" title="荣誉证书">
        <template #body>
          <ul class="list-disc pl-5">
            <li v-for="aw in r.awards" :key="aw.title">{{ aw.date }} · {{ aw.title }}</li>
          </ul>
        </template>
      </Section>

      <Section v-if="r.summary" title="自我评价">
        <template #body><p class="whitespace-pre-line">{{ r.summary }}</p></template>
      </Section>
    </div>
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
    return () => h('section', { class: 'space-y-1' }, [
      h('h2', { class: 'font-semibold text-[13px] border-b border-gray-300 mb-1' }, props.title),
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
</script>

