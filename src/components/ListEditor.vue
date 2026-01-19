<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between">
      <div class="text-sm font-semibold">{{ title }}</div>
      <button
        type="button"
        class="px-3 py-1.5 rounded bg-emerald-600 text-white text-sm hover:bg-emerald-700"
        @click="add()"
      >
        + 新增
      </button>
    </div>

    <div v-if="modelValue.length === 0" class="text-sm text-gray-500">暂无数据，点击“新增”添加一条。</div>

    <div
      v-for="(item, idx) in modelValue"
      :key="idx"
      class="rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden bg-white dark:bg-gray-900"
    >
      <div class="px-3 py-2 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
        <div class="text-sm font-medium">{{ itemTitle?.(item, idx) ?? `${title} #${idx + 1}` }}</div>
        <div class="flex items-center gap-2">
          <button type="button" class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700" @click="move(idx, -1)" :disabled="idx===0">上移</button>
          <button type="button" class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700" @click="move(idx, 1)" :disabled="idx===modelValue.length-1">下移</button>
          <button type="button" class="text-xs px-2 py-1 rounded bg-red-600 text-white hover:bg-red-700" @click="remove(idx)">删除</button>
        </div>
      </div>

      <div class="p-3">
        <slot name="item" :item="item" :index="idx" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  modelValue: any[]
  create: () => any
  itemTitle?: (item: any, index: number) => string
}>()

const emit = defineEmits<{ (e: 'update:modelValue', v: any[]): void }>()

function add() {
  emit('update:modelValue', [...props.modelValue, props.create()])
}

function remove(i: number) {
  const next = props.modelValue.slice()
  next.splice(i, 1)
  emit('update:modelValue', next)
}

function move(i: number, delta: number) {
  const j = i + delta
  if (j < 0 || j >= props.modelValue.length) return
  const next = props.modelValue.slice()
  const tmp = next[i]
  next[i] = next[j]
  next[j] = tmp
  emit('update:modelValue', next)
}
</script>

