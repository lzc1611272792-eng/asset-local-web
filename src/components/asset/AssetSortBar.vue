<script setup lang="ts">
import type { AssetSortValue, OptionItem } from '../../types/asset'

defineProps<{
  modelValue: AssetSortValue
  options: OptionItem[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: AssetSortValue]
}>()
</script>

<template>
  <label class="sort-field">
    <span>排序</span>
    <select :value="modelValue" @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value as AssetSortValue)">
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </label>
</template>

<style scoped>
.sort-field {
  display: inline-grid;
  gap: 0.4rem;
}

span {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

select {
  border-radius: 1rem;
  border: 1px solid var(--color-border);
  background: white;
  padding: 0.8rem 1rem;
}
</style>
