<script setup lang="ts">
import type { AssetFilterState, OptionItem } from '../../types/asset'

defineProps<{
  modelValue: AssetFilterState
  typeOptions: OptionItem[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: AssetFilterState]
}>()

function updateType(type: AssetFilterState['type']) {
  emit('update:modelValue', { type })
}
</script>

<template>
  <div class="filter-bar">
    <button
      v-for="option in typeOptions"
      :key="option.value"
      class="filter-chip"
      :class="{ active: option.value === modelValue.type }"
      @click="updateType(option.value as AssetFilterState['type'])"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.filter-chip {
  border: none;
  border-radius: 999px;
  padding: 0.65rem 0.85rem;
  background: white;
  color: var(--color-text-muted);
}

.filter-chip.active {
  background: var(--color-secondary);
  color: var(--color-primary);
}
</style>
