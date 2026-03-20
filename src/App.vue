<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter, RouterView } from 'vue-router'
import AppBottomNav from './components/layout/AppBottomNav.vue'
import AppSidebar from './components/layout/AppSidebar.vue'
import { useResponsive } from './composables/useResponsive'

const route = useRoute()
const router = useRouter()
const { isDesktop } = useResponsive()

const navItems = [
  { label: '资产', route: '/' },
  { label: '新增', route: '/assets/new' },
  { label: '统计', route: '/stats' },
  { label: '设置', route: '/settings' },
]

const currentRoute = computed(() => route.path)

function navigate(target: string) {
  if (target !== route.path) {
    router.push(target)
  }
}
</script>

<template>
  <div class="app-shell">
    <AppSidebar
      v-if="isDesktop"
      :items="navItems"
      :current-route="currentRoute"
      @navigate="navigate"
    />
    <div class="app-main">
      <RouterView />
    </div>
    <AppBottomNav
      v-if="!isDesktop"
      :items="navItems"
      :current-route="currentRoute"
      @navigate="navigate"
    />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr;
  background: var(--color-surface);
}

.app-main {
  min-width: 0;
}

@media (min-width: 960px) {
  .app-shell {
    grid-template-columns: 260px 1fr;
  }
}
</style>
