<template>
  <div class="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <!-- 顶部 -->
    <header class="sticky top-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-2">
          <div class="h-9 w-9 rounded-lg bg-emerald-500 text-white grid place-items-center font-bold">R</div>
          <span class="font-semibold text-lg leading-tight hidden sm:block">ResumeCraft</span>
        </RouterLink>
        <nav class="flex items-center gap-3 text-sm">
          <RouterLink class="hover:text-emerald-600" to="/">模板</RouterLink>
          <a href="https://dashscope.aliyun.com/" target="_blank" class="hover:text-emerald-600">通义千问</a>
        </nav>
      </div>
    </header>

    <!-- 具体内容插槽 -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- 底部 -->
    <footer class="border-t border-gray-200 dark:border-gray-800 text-center text-xs py-4">
      © {{ new Date().getFullYear() }} ResumeCraft. 与阿里云 ESA 共建。
    </footer>
  </div>
</template>
<script setup lang="ts"></script>
