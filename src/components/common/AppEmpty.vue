<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  actionText?: string
}>()

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <section class="empty-state card">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <button v-if="actionText" class="primary-button" @click="emit('action')">{{ actionText }}</button>
  </section>
</template>

<style scoped>
.empty-state {
  text-align: center;
  padding: 2rem 1.25rem;
}

h3 {
  margin: 0 0 0.5rem;
}

p {
  margin: 0 0 1rem;
  color: var(--color-text-muted);
}
</style>
