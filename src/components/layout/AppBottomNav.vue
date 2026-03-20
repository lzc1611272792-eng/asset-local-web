<script setup lang="ts">
interface NavItem {
  label: string
  route: string
}

defineProps<{
  items: NavItem[]
  currentRoute?: string
}>()

const emit = defineEmits<{
  navigate: [route: string]
}>()
</script>

<template>
  <nav class="bottom-nav">
    <button
      v-for="item in items"
      :key="item.route"
      class="nav-button"
      :class="{ active: item.route === currentRoute }"
      @click="emit('navigate', item.route)"
    >
      {{ item.label }}
    </button>
  </nav>
</template>

<style scoped>
.bottom-nav {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
  padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
  background: rgba(251, 250, 247, 0.96);
  backdrop-filter: blur(14px);
  border-top: 1px solid var(--color-border);
  z-index: 30;
}

.nav-button {
  border: none;
  background: transparent;
  padding: 0.65rem 0.5rem;
  border-radius: 999px;
  color: var(--color-text-muted);
  font-weight: 600;
}

.nav-button.active {
  background: var(--color-primary);
  color: white;
}
</style>
