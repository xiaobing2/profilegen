<template>
  <MainLayout>
    <div class="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-12 gap-6">
      <!-- 预览区 -->
      <section class="lg:col-span-8 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <div class="font-semibold">{{ tpl?.name }}</div>
          <RouterLink :to="`/editor/${id}`" class="inline-block px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700 text-sm">使用此模板</RouterLink>
        </div>
        <div class="p-6 bg-gray-100 dark:bg-gray-800/40 flex justify-center">
          <div class="w-full max-w-[780px] aspect-[1/1.414] bg-white border border-gray-200 shadow-sm rounded overflow-hidden">
            <div class="h-full grid place-items-center text-gray-400">模板 {{ id }} 预览占位</div>
          </div>
        </div>
      </section>

      <!-- 侧栏设置 -->
      <aside class="lg:col-span-4 space-y-6">
        <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 space-y-4">
          <div class="font-semibold">全职业通用简历模板</div>
          <div class="space-y-3 text-sm">
            <div>
              <label class="block mb-1 font-medium">选择语言：</label>
              <select class="w-full rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
                <option>中文（简体）</option>
                <option>English</option>
              </select>
            </div>
            <div>
              <label class="block mb-1 font-medium">选择颜色：</label>
              <div class="flex flex-wrap gap-1">
                <span v-for="c in colors" :key="c" :style="{ background: c }" class="h-6 w-6 rounded cursor-pointer border border-white outline outline-1 outline-gray-300"></span>
              </div>
            </div>
            <div>
              <label class="block mb-1 font-medium">封面设置：</label>
              <select class="w-full rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"><option>隐藏</option><option>展示</option></select>
            </div>
            <div>
              <label class="block mb-1 font-medium">自荐信：</label>
              <select class="w-full rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"><option>隐藏</option><option>展示</option></select>
            </div>
            <ul class="text-xs list-disc pl-5 text-gray-500 space-y-1 pt-2 border-t border-gray-200 dark:border-gray-800">
              <li>支持导出文档、打印、云端保存、分享转发。</li>
              <li>支持手机、微信公众号编辑简历。</li>
              <li>支持简历高质量、自荐信、多页简历。</li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const route = useRoute()
const id = computed(() => route.params.id as string)

const tplMap: Record<string, any> = {
  modern: { name: '简约现代' },
  'dark-side': { name: '深色左右栏' },
  fresh: { name: '清新浅绿' }
}
const tpl = computed(() => tplMap[id.value])

const colors = ['#000', '#0f172a', '#7c3aed', '#2563eb', '#0284c7', '#059669', '#16a34a', '#65a30d', '#eab308', '#ea580c', '#dc2626', '#00000000']
</script>
