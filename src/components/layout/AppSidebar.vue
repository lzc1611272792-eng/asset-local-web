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
  <aside class="sidebar">
    <div>
      <p class="eyebrow">Asset Local</p>
      <h1>本地资产计算</h1>
      <p class="lead">拍照、记录、计算都保存在当前设备浏览器。</p>
    </div>

    <nav class="sidebar-nav">
      <button
        v-for="item in items"
        :key="item.route"
        class="sidebar-link"
        :class="{ active: item.route === currentRoute }"
        @click="emit('navigate', item.route)"
      >
        {{ item.label }}
      </button>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  min-height: 100vh;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: linear-gradient(180deg, #fff8f0 0%, #f1f4fa 100%);
  color: var(--color-text);
}

.eyebrow {
  margin: 0 0 0.5rem;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.75rem;
}

h1 {
  margin: 0;
  font-size: 2rem;
}

.lead {
  color: var(--color-text-muted);
}

.sidebar-nav {
  display: grid;
  gap: 0.75rem;
}

.sidebar-link {
  border: none;
  padding: 0.9rem 1rem;
  border-radius: 1rem;
  text-align: left;
  background: rgba(255, 255, 255, 0.72);
  color: inherit;
  font-size: 1rem;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px var(--color-border);
}

.sidebar-link.active {
  background: white;
  box-shadow: 0 10px 24px rgba(34, 58, 94, 0.1);
}
</style>
