<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
  subtext?: string
}>()
</script>

<template>
  <article class="stat-card card">
    <p>{{ label }}</p>
    <strong>{{ value }}</strong>
    <span v-if="subtext">{{ subtext }}</span>
  </article>
</template>

<style scoped>
.stat-card {
  display: grid;
  gap: 0.45rem;
}

p,
span {
  margin: 0;
  color: var(--color-text-muted);
}

strong {
  font-size: 1.75rem;
}
</style>
