<template>
  <MainLayout>
    <div class="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
      <!-- 左侧分类 -->
      <aside class="space-y-4 md:col-span-1">
        <div v-for="group in categories" :key="group.name" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
          <div class="px-4 py-3 font-semibold border-b border-gray-200 dark:border-gray-800">{{ group.name }}</div>
          <ul class="divide-y divide-gray-200 dark:divide-gray-800">
            <li v-for="c in group.items" :key="c" :class="['px-4 py-2 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800', { 'text-emerald-600 font-medium': c === activeCat }]" @click="activeCat = c">{{ c }}</li>
          </ul>
        </div>
      </aside>

      <!-- 模板卡片列表 -->
      <section class="md:col-span-3 grid gap-6" :class="{ 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3': true }">
        <RouterLink v-for="tpl in filtered" :key="tpl.id" :to="`/template/${tpl.id}`" class="group rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-lg transition">
          <div class="h-40 bg-gradient-to-br" :class="tpl.cover"></div>
          <div class="p-4">
            <div class="font-medium">{{ tpl.name }}</div>
            <div class="text-xs text-gray-500 mt-1">{{ tpl.desc }}</div>
          </div>
        </RouterLink>
      </section>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import MainLayout from '../layouts/MainLayout.vue'

const categories = [
  { name: '模板风格', items: ['热门', '简洁', '左右分栏', '双栏', '彩色', '程序员'] }
]

const templates = [
  { id: 'modern', name: '简约现代', desc: '黑色极简线条', cover: 'from-gray-300 to-gray-100', cat: '简洁' },
  { id: 'dark-side', name: '深色左右栏', desc: '深蓝侧边栏布局', cover: 'from-sky-400 to-indigo-600', cat: '左右分栏' },
  { id: 'fresh', name: '清新浅绿', desc: '绿色标题条', cover: 'from-emerald-300 to-teal-200', cat: '彩色' }
]

const activeCat = ref('热门')
const filtered = computed(() => {
  if (activeCat.value === '热门') return templates
  return templates.filter(t => t.cat === activeCat.value)
})
</script>
