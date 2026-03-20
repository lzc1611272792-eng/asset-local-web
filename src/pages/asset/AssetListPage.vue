<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppEmpty from '../../components/common/AppEmpty.vue'
import AppHeader from '../../components/common/AppHeader.vue'
import AppSearchInput from '../../components/common/AppSearchInput.vue'
import AssetCard from '../../components/asset/AssetCard.vue'
import AssetFilterBar from '../../components/asset/AssetFilterBar.vue'
import AssetSortBar from '../../components/asset/AssetSortBar.vue'
import AppPageContainer from '../../components/layout/AppPageContainer.vue'
import { useAssetFilters } from '../../composables/useAssetFilters'
import { useAssetStore } from '../../stores/asset'
import { formatCurrency } from '../../utils/currency'

const router = useRouter()
const assetStore = useAssetStore()

const { query, filters, sort, filteredAssets } = useAssetFilters(() => assetStore.assetList.value)

const typeOptions = [
  { label: '全部', value: 'all' },
  { label: '电子', value: 'electronics' },
  { label: '家电', value: 'appliance' },
  { label: '家具', value: 'furniture' },
  { label: '交通', value: 'vehicle' },
  { label: '贵重', value: 'luxury' },
  { label: '其他', value: 'other' },
]

const sortOptions = [
  { label: '最近更新', value: 'updatedAt_desc' },
  { label: '购买时间从近到远', value: 'purchaseDate_desc' },
  { label: '购买时间从远到近', value: 'purchaseDate_asc' },
  { label: '金额从高到低', value: 'purchasePrice_desc' },
  { label: '金额从低到高', value: 'purchasePrice_asc' },
]

const pageSubtitle = computed(() => `${assetStore.assetList.value.length} 项资产保存在当前设备`)
const totalPurchaseValue = computed(() => assetStore.assetList.value.reduce((sum, asset) => sum + asset.purchasePrice, 0))
const totalCurrentValue = computed(() => assetStore.assetList.value.reduce((sum, asset) => sum + asset.currentValue, 0))

onMounted(() => {
  assetStore.load()
})
</script>

<template>
  <AppPageContainer>
    <AppHeader title="资产总览" :subtitle="pageSubtitle" />

    <section class="hero-panel">
      <article class="hero-copy card">
        <p class="eyebrow">Local Asset Studio</p>
        <h3>把照片、价格和购入时间整理成一份更清晰的本地资产账本。</h3>
        <p class="hero-text">适合在手机上快速录入，在桌面上集中浏览，所有数据默认都留在本机浏览器里。</p>
        <button class="primary-button" @click="router.push('/assets/new')">新增资产</button>
      </article>

      <article class="hero-stats card">
        <div>
          <span>总原值</span>
          <strong>{{ formatCurrency(totalPurchaseValue) }}</strong>
        </div>
        <div>
          <span>当前估值</span>
          <strong>{{ formatCurrency(totalCurrentValue) }}</strong>
        </div>
        <div>
          <span>资产数量</span>
          <strong>{{ assetStore.assetList.value.length }}</strong>
        </div>
      </article>
    </section>

    <section class="toolbar card">
      <AppSearchInput v-model="query" />
      <div class="toolbar-row">
        <AssetFilterBar v-model="filters" :type-options="typeOptions" />
        <AssetSortBar v-model="sort" :options="sortOptions" />
      </div>
    </section>

    <section v-if="filteredAssets.length" class="asset-list">
      <AssetCard v-for="asset in filteredAssets" :key="asset.id" :asset="asset" @click="router.push(`/assets/${$event}`)" />
    </section>

    <AppEmpty
      v-else
      title="还没有资产记录"
      description="先新增一条资产，后续就可以在这里查看图片、金额和估值。"
      action-text="新增第一条资产"
      @action="router.push('/assets/new')"
    />
  </AppPageContainer>
</template>

<style scoped>
.hero-panel,
.toolbar {
  display: grid;
  gap: 1rem;
  margin-bottom: 1rem;
}

.hero-copy {
  padding: 1.4rem;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(255, 241, 229, 0.85));
}

.eyebrow {
  margin: 0 0 0.55rem;
  color: var(--color-primary);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h3 {
  margin: 0;
  font-size: clamp(1.4rem, 4vw, 2rem);
}

.hero-text {
  margin: 0.85rem 0 1.2rem;
  color: var(--color-text-muted);
}

.hero-stats {
  display: grid;
  gap: 0.85rem;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(241, 244, 250, 0.95));
}

.hero-stats div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--color-border);
}

.hero-stats div:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.hero-stats span {
  color: var(--color-text-muted);
}

.hero-stats strong {
  color: var(--color-primary);
  font-size: 1.1rem;
}

.toolbar-row,
.asset-list {
  display: grid;
  gap: 1rem;
}

@media (min-width: 960px) {
  .hero-panel {
    grid-template-columns: minmax(0, 1.6fr) minmax(320px, 0.9fr);
    align-items: stretch;
  }

  .toolbar-row {
    grid-template-columns: 1fr auto;
    align-items: end;
  }
}
</style>
