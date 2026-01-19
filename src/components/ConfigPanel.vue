<template>
  <div class="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4" @click.self="close">
    <div class="bg-white dark:bg-gray-900 rounded-xl w-full max-w-[400px] max-h-[90vh] overflow-y-auto shadow-lg">
      <div class="p-6 space-y-6">
        <h3 class="text-lg font-semibold">样式设置</h3>

        <!-- 标签页导航 -->
        <div class="flex gap-2 border-b border-gray-200 dark:border-gray-800 pb-2">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            class="px-3 py-1.5 text-sm rounded"
            :class="activeTab === tab.id ? 'bg-teal-500 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- 间距设置 -->
        <div v-if="activeTab === 'spacing'" class="space-y-4">
          <div class="space-y-1">
            <label class="text-sm font-medium flex justify-between">
              <span>Section 间距</span>
              <span class="text-xs text-gray-500">{{ cfg.sectionGap }} px</span>
            </label>
            <input type="range" min="8" max="32" step="2" :value="cfg.sectionGap" @input="updateGap" class="w-full" />
          </div>
        </div>

        <!-- 字体/语言 -->
        <div v-if="activeTab === 'font'" class="space-y-4">
          <div class="space-y-1">
            <label class="text-sm font-medium">字体/语言</label>
            <select :value="cfg.font" @change="updateFont" class="w-full rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm">
              <option value="cn">中文（简体）</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        <!-- 皮肤设置 -->
        <div v-if="activeTab === 'skin'" class="space-y-4">
          <div class="space-y-1">
            <label class="text-sm font-medium">主色</label>
            <div class="flex items-center gap-2">
              <input type="color" :value="cfg.primary" @input="updatePrimary" class="w-10 h-6 p-0 border border-gray-300" />
              <input type="text" :value="cfg.primary" @input="updatePrimaryText" class="flex-1 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-sm" />
            </div>
          </div>
        </div>

        <!-- 标题设置 -->
        <div v-if="activeTab === 'title'" class="space-y-4">
          <div class="space-y-1">
            <label class="text-sm font-medium flex justify-between">
              <span>姓名字号</span>
              <span class="text-xs text-gray-500">{{ cfg.nameSize }} px</span>
            </label>
            <input type="range" min="20" max="32" step="1" :value="cfg.nameSize" @input="updateNameSize" class="w-full" />
          </div>
          <div class="space-y-2 border-t border-gray-200 dark:border-gray-800 pt-4">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" :checked="cfg.showJobTitle" @change="updateShowJobTitle" class="rounded" />
              <span class="text-sm">显示求职标题</span>
            </label>
          </div>
        </div>

        <!-- 封面设置 -->
        <div v-if="activeTab === 'cover'" class="space-y-4">
          <div class="space-y-2">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" :checked="cfg.showBanner" @change="updateShowBanner" class="rounded" />
              <span class="text-sm">显示顶部横条</span>
            </label>
          </div>
        </div>

        <!-- 自荐信 -->
        <div v-if="activeTab === 'letter'" class="space-y-4">
          <p class="text-xs text-gray-500">自荐信内容在"自我评价"步骤中编辑</p>
          <div class="space-y-2">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" :checked="cfg.showCover" @change="updateShowCover" class="rounded" />
              <span class="text-sm">显示自荐信封面页</span>
            </label>
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-2 border-t border-gray-200 dark:border-gray-800">
          <button class="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700" @click="reset">重置</button>
          <button class="px-3 py-1.5 text-sm bg-emerald-600 text-white rounded hover:bg-emerald-700" @click="close">关闭</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useConfigStore } from '../stores/config'

const props = defineProps<{
  activeTab?: 'spacing' | 'font' | 'skin' | 'title' | 'cover' | 'letter'
}>()

const store = useConfigStore()
const cfg = computed(() => store.config)

const emit = defineEmits(['close'])

const tabs = [
  { id: 'spacing' as const, label: '间距设置' },
  { id: 'font' as const, label: '字体/语言' },
  { id: 'skin' as const, label: '皮肤设置' },
  { id: 'title' as const, label: '标题设置' },
  { id: 'cover' as const, label: '封面设置' },
  { id: 'letter' as const, label: '自荐信' }
]

const activeTab = ref(props.activeTab || 'spacing')

watch(() => props.activeTab, (newTab) => {
  if (newTab) activeTab.value = newTab
})

function updateFont(e: Event) {
  const target = e.target as HTMLSelectElement
  store.set({ font: target.value as 'cn' | 'en' })
}

function updatePrimary(e: Event) {
  const target = e.target as HTMLInputElement
  store.set({ primary: target.value })
}

function updatePrimaryText(e: Event) {
  const target = e.target as HTMLInputElement
  if (/^#[0-9A-Fa-f]{6}$/.test(target.value)) {
    store.set({ primary: target.value })
  }
}

function updateGap(e: Event) {
  const target = e.target as HTMLInputElement
  store.set({ sectionGap: Number(target.value) })
}

function updateNameSize(e: Event) {
  const target = e.target as HTMLInputElement
  store.set({ nameSize: Number(target.value) })
}

function updateShowJobTitle(e: Event) {
  const target = e.target as HTMLInputElement
  store.set({ showJobTitle: target.checked })
}

function updateShowBanner(e: Event) {
  const target = e.target as HTMLInputElement
  store.set({ showBanner: target.checked })
}

function updateShowCover(e: Event) {
  const target = e.target as HTMLInputElement
  store.set({ showCover: target.checked })
}

function close() {
  emit('close')
}

function reset() {
  store.reset()
}
</script>
