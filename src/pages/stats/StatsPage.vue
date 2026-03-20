<script setup lang="ts">
import { computed, onMounted } from 'vue'
import AppHeader from '../../components/common/AppHeader.vue'
import AppStatCard from '../../components/common/AppStatCard.vue'
import AppPageContainer from '../../components/layout/AppPageContainer.vue'
import { useAssetStore } from '../../stores/asset'
import { getAssetTypeLabel } from '../../utils/assetDisplay'
import { formatCurrency } from '../../utils/currency'

const assetStore = useAssetStore()

onMounted(() => {
  assetStore.load()
})

const stats = computed(() => {
  const items = assetStore.assetList.value
  const grouped = new Map<string, { count: number; totalPurchaseValue: number; totalCurrentValue: number }>()

  for (const item of items) {
    const current = grouped.get(item.type) ?? { count: 0, totalPurchaseValue: 0, totalCurrentValue: 0 }
    current.count += 1
    current.totalPurchaseValue += item.purchasePrice
    current.totalCurrentValue += item.currentValue
    grouped.set(item.type, current)
  }

  return {
    totalPurchaseValue: items.reduce((sum, item) => sum + item.purchasePrice, 0),
    totalCurrentValue: items.reduce((sum, item) => sum + item.currentValue, 0),
    assetCount: items.length,
    groupedByType: Array.from(grouped.entries()).map(([type, value]) => ({ type, ...value })),
    latestAssets: [...items]
      .sort((left, right) => right.purchaseDate.localeCompare(left.purchaseDate))
      .slice(0, 5),
  }
})
</script>

<template>
  <AppPageContainer>
    <AppHeader title="统计概览" subtitle="快速查看总原值、估值和最近购入的资产" />

    <section class="overview-banner card">
      <div>
        <p class="overview-label">Overview</p>
        <h3>用更轻量的方式看清资产沉淀，不必把数据交给云端。</h3>
      </div>
      <p class="overview-copy">这版先聚焦个人资产总览，后续还可以继续加图表、分类预算和多设备同步。</p>
    </section>

    <section class="stats-grid">
      <AppStatCard label="总原值" :value="formatCurrency(stats.totalPurchaseValue)" />
      <AppStatCard label="当前估值" :value="formatCurrency(stats.totalCurrentValue)" />
      <AppStatCard label="资产数量" :value="stats.assetCount" subtext="保存在本地" />
    </section>

    <section class="insight-grid">
      <article class="card">
        <h3>按类型汇总</h3>
        <ul class="list-grid">
          <li v-for="item in stats.groupedByType" :key="item.type">
            <span>{{ getAssetTypeLabel(item.type as any) }}</span>
            <strong>{{ formatCurrency(item.totalCurrentValue) }}</strong>
          </li>
          <li v-if="!stats.groupedByType.length">
            <span>暂无数据</span>
          </li>
        </ul>
      </article>

      <article class="card">
        <h3>最近购买</h3>
        <ul class="list-grid">
          <li v-for="item in stats.latestAssets" :key="item.id">
            <span>{{ item.name }}</span>
            <strong>{{ item.purchaseDate }}</strong>
          </li>
          <li v-if="!stats.latestAssets.length">
            <span>暂无资产记录</span>
          </li>
        </ul>
      </article>
    </section>
  </AppPageContainer>
</template>

<style scoped>
.overview-banner,
.stats-grid,
.insight-grid {
  display: grid;
  gap: 1rem;
}

.overview-banner {
  margin-bottom: 1rem;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(255, 241, 229, 0.82));
}

.overview-label {
  margin: 0 0 0.45rem;
  color: var(--color-primary);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.overview-copy {
  margin: 0;
  color: var(--color-text-muted);
}

.insight-grid {
  margin-top: 1rem;
}

h3 {
  margin-top: 0;
}

.list-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.8rem;
}

li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

@media (min-width: 960px) {
  .stats-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .insight-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
