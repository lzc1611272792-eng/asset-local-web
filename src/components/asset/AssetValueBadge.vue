<script setup lang="ts">
import { computed } from 'vue'
import { formatCurrency } from '../../utils/currency'

const props = defineProps<{
  purchasePrice: number
  currentValue?: number | null
  depreciationMethod?: 'none' | 'straight-line' | 'manual-rate'
}>()

const text = computed(() => {
  if (props.currentValue == null) return '未计算估值'
  if (props.depreciationMethod === 'none') return `原值保留 ${formatCurrency(props.currentValue)}`
  return `当前估值 ${formatCurrency(props.currentValue)}`
})
</script>

<template>
  <span class="value-badge">{{ text }}</span>
</template>

<style scoped>
.value-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.75rem;
  border-radius: 999px;
  background: var(--color-soft-fill);
  color: var(--color-primary);
  font-weight: 700;
}
</style>
