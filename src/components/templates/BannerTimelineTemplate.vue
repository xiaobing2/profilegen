<template>
  <article class="resume max-w-[820px] mx-auto bg-white text-[12px] leading-[1.45]">
    <!-- Top banner -->
    <div v-if="cfg.showBanner" class="text-white px-8 py-5 flex items-start gap-6" style="background: var(--primary)">
      <img v-if="r.basic.avatar" :src="r.basic.avatar" class="w-24 h-24 object-cover rounded border border-white/40" />
      <div v-else class="w-24 h-24 rounded border border-white/40 grid place-items-center text-xs">头像</div>
      <div class="flex-1">
        <h1 class="font-bold tracking-wide" style="font-size: var(--name-size)">{{ r.basic.name }}</h1>
        <p v-if="cfg.showJobTitle" class="mt-1">{{ r.intent.title }} ｜ {{ r.basic.city }}</p>
        <div class="mt-2 grid grid-cols-3 gap-y-1 w-full max-w-md text-[11px]">
          <span v-if="r.basic.phone">☎ {{ r.basic.phone }}</span>
          <span v-if="r.basic.email">✉ {{ r.basic.email }}</span>
          <span v-if="r.intent.salary">💰 {{ r.intent.salary }}</span>
          <span v-if="r.intent.availability">⏱ {{ r.intent.availability }}</span>
        </div>
      </div>
    </div>

    <section class="px-8 py-6 space-y-6">
      <TimeBlock v-if="r.education.length" title="教育背景" icon="🎓">
        <template #body>
          <div v-for="e in r.education" :key="e.school+e.start" class="mb-3">
            <div class="flex justify-between font-medium">
              <span>{{ e.school }} · {{ e.major }} · {{ e.degree }}</span>
              <span>{{ e.start }} - {{ e.end }}</span>
            </div>
            <p class="text-[11px] text-gray-700" v-if="e.gpa || e.desc">{{ e.gpa }} {{ e.desc }}</p>
          </div>
        </template>
      </TimeBlock>

      <TimeBlock v-if="r.work.length" title="工作经验" icon="🛠">
        <template #body>
          <div v-for="w in r.work" :key="w.company+w.start" class="mb-3">
            <div class="flex justify-between font-medium">
              <span>{{ w.company }} · {{ w.position }}</span>
              <span>{{ w.start }} - {{ w.end }}</span>
            </div>
            <ul class="list-disc pl-5 text-[11px] whitespace-pre-line">
              <li v-for="line in w.desc.split('\n')" :key="line">{{ line }}</li>
            </ul>
          </div>
        </template>
      </TimeBlock>

      <TimeBlock v-if="r.projects.length" title="项目经验" icon="📌">
        <template #body>
          <div v-for="p in r.projects" :key="p.name+p.start" class="mb-3">
            <div class="flex justify-between font-medium">
              <span>{{ p.name }} · {{ p.role }}</span>
              <span>{{ p.start }} - {{ p.end }}</span>
            </div>
            <p class="text-[11px]" v-if="p.intro">{{ p.intro }}</p>
            <p class="text-[11px] whitespace-pre-line" v-if="p.responsibilities"><strong>职责：</strong>{{ p.responsibilities }}</p>
            <p class="text-[11px] whitespace-pre-line" v-if="p.results"><strong>成果：</strong>{{ p.results }}</p>
          </div>
        </template>
      </TimeBlock>

      <TimeBlock v-if="r.awards.length" title="荣誉证书" icon="🏆">
        <template #body>
          <ul class="list-disc pl-5 text-[11px] text-gray-700">
            <li v-for="aw in r.awards" :key="aw.title">{{ aw.date }} · {{ aw.title }}</li>
          </ul>
        </template>
      </TimeBlock>

      <TimeBlock v-if="r.summary" title="自我评价" icon="💡">
        <template #body><p class="text-[11px] whitespace-pre-line">{{ r.summary }}</p></template>
      </TimeBlock>
    </section>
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
export const TimeBlock = defineComponent({
  name: 'TimeBlock',
  props: { title: { type: String, required: true }, icon: { type: String, required: true } },
  setup(props, { slots }) {
    return () => h('div', { class: 'flex gap-4' }, [
      h('div', { class: 'flex flex-col items-center text-[18px] pt-1' }, [
        h('span', props.icon),
        h('div', { class: 'flex-1 w-px bg-gray-300' })
      ]),
      h('div', { class: 'flex-1 space-y-1' }, [
        h('h2', { class: 'font-semibold text-[13px] mb-1' }, props.title),
        slots.body && slots.body()
      ])
    ])
  }
})
</script>

