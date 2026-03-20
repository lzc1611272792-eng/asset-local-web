import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'asset-list',
      component: () => import('../pages/asset/AssetListPage.vue'),
    },
    {
      path: '/assets/new',
      name: 'asset-create',
      component: () => import('../pages/asset/AssetCreatePage.vue'),
    },
    {
      path: '/assets/:id',
      name: 'asset-detail',
      component: () => import('../pages/asset/AssetDetailPage.vue'),
    },
    {
      path: '/assets/:id/edit',
      name: 'asset-edit',
      component: () => import('../pages/asset/AssetEditPage.vue'),
    },
    {
      path: '/stats',
      name: 'stats',
      component: () => import('../pages/stats/StatsPage.vue'),
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../pages/settings/SettingsPage.vue'),
    },
  ],
})

export default router
