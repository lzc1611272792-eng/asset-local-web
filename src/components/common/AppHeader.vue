<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  showBack?: boolean
  rightText?: string
  rightDisabled?: boolean
}>()

const emit = defineEmits<{
  back: []
  rightClick: []
}>()
</script>

<template>
  <header class="header">
    <div class="header-main">
      <button v-if="showBack" class="ghost-button" @click="emit('back')">返回</button>
      <div>
        <h2>{{ title }}</h2>
        <p v-if="subtitle">{{ subtitle }}</p>
      </div>
    </div>
    <button
      v-if="rightText"
      class="ghost-button"
      :disabled="rightDisabled"
      @click="emit('rightClick')"
    >
      {{ rightText }}
    </button>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.header-main {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

h2 {
  margin: 0;
  font-size: clamp(1.5rem, 4vw, 2rem);
}

p {
  margin: 0.35rem 0 0;
  color: var(--color-text-muted);
}
</style>
