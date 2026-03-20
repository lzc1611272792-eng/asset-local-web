<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
  }>(),
  {
    placeholder: '搜索资产名称、品牌或备注',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <input
    class="search-input"
    :value="props.modelValue"
    :placeholder="placeholder"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<style scoped>
.search-input {
  width: 100%;
  border: 1px solid var(--color-border);
  background: white;
  border-radius: 1rem;
  padding: 0.95rem 1rem;
}
</style>
