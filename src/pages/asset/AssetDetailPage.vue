<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppConfirmDialog from '../../components/common/AppConfirmDialog.vue'
import AppHeader from '../../components/common/AppHeader.vue'
import AssetImagePreview from '../../components/asset/AssetImagePreview.vue'
import AssetValueBadge from '../../components/asset/AssetValueBadge.vue'
import AppPageContainer from '../../components/layout/AppPageContainer.vue'
import { calculateCurrentValue } from '../../services/asset/assetCalculator'
import { useAssetStore } from '../../stores/asset'
import { getAssetTypeLabel, getDepreciationLabel } from '../../utils/assetDisplay'
import { formatCurrency } from '../../utils/currency'
import { formatDate, formatHoldingMonths, getMonthDifference } from '../../utils/date'

const route = useRoute()
const router = useRouter()
const assetStore = useAssetStore()
const confirmOpen = ref(false)
const detail = ref<Awaited<ReturnType<typeof assetStore.getAsset>> | null>(null)

const currentValue = computed(() => (detail.value ? calculateCurrentValue(detail.value.asset) : 0))
const holdingText = computed(() => {
  if (!detail.value) return '--'
  return formatHoldingMonths(getMonthDifference(detail.value.asset.purchaseDate))
})

onMounted(async () => {
  await assetStore.load()
  detail.value = await assetStore.getAsset(String(route.params.id))
  if (!detail.value) {
    router.replace('/')
  }
})

async function removeAsset() {
  await assetStore.removeAsset(String(route.params.id))
  confirmOpen.value = false
  router.replace('/')
}
</script>

<template>
  <AppPageContainer v-if="detail">
    <AppHeader
      title="资产详情"
      subtitle="本地保存，可随时编辑和导出"
      show-back
      right-text="编辑"
      @back="router.back()"
      @right-click="router.push(`/assets/${detail.asset.id}/edit`)"
    />

    <section class="detail-hero card">
      <div>
        <p class="kicker">{{ getAssetTypeLabel(detail.asset.type) }}</p>
        <h3>{{ detail.asset.name }}</h3>
        <p class="hero-note">购入于 {{ formatDate(detail.asset.purchaseDate) }}，已持有 {{ holdingText }}</p>
      </div>
      <div class="hero-metric">
        <span>当前估值</span>
        <strong>{{ formatCurrency(currentValue) }}</strong>
      </div>
    </section>

    <AssetImagePreview :images="detail.images" />

    <section class="detail-grid">
      <article class="card detail-card">
        <p class="kicker">基础信息</p>
        <h3>{{ detail.asset.name }}</h3>
        <dl>
          <div>
            <dt>资产类型</dt>
            <dd>{{ getAssetTypeLabel(detail.asset.type) }}</dd>
          </div>
          <div>
            <dt>购买金额</dt>
            <dd>{{ formatCurrency(detail.asset.purchasePrice) }}</dd>
          </div>
          <div>
            <dt>购买日期</dt>
            <dd>{{ formatDate(detail.asset.purchaseDate) }}</dd>
          </div>
          <div>
            <dt>持有时长</dt>
            <dd>{{ holdingText }}</dd>
          </div>
          <div>
            <dt>品牌 / 型号</dt>
            <dd>{{ detail.asset.brand || '--' }} / {{ detail.asset.model || '--' }}</dd>
          </div>
          <div>
            <dt>数量</dt>
            <dd>{{ detail.asset.quantity }}</dd>
          </div>
        </dl>
      </article>

      <article class="card detail-card">
        <p class="kicker">资产估值</p>
        <AssetValueBadge
          :purchase-price="detail.asset.purchasePrice"
          :current-value="currentValue"
          :depreciation-method="detail.asset.depreciationMethod"
        />
        <dl>
          <div>
            <dt>当前估值</dt>
            <dd>{{ formatCurrency(currentValue) }}</dd>
          </div>
          <div>
            <dt>折旧方式</dt>
            <dd>{{ getDepreciationLabel(detail.asset.depreciationMethod) }}</dd>
          </div>
          <div>
            <dt>残值率</dt>
            <dd>{{ detail.asset.residualRate ?? 0 }}%</dd>
          </div>
          <div v-if="detail.asset.usefulLifeYears">
            <dt>使用年限</dt>
            <dd>{{ detail.asset.usefulLifeYears }} 年</dd>
          </div>
          <div v-if="detail.asset.manualAnnualRate">
            <dt>年折旧率</dt>
            <dd>{{ detail.asset.manualAnnualRate }}%</dd>
          </div>
        </dl>
      </article>
    </section>

    <article class="card detail-card" v-if="detail.asset.note">
      <p class="kicker">备注</p>
      <p class="note-text">{{ detail.asset.note }}</p>
    </article>

    <div class="detail-actions">
      <button class="ghost-button" @click="confirmOpen = true">删除资产</button>
      <button class="primary-button" @click="router.push(`/assets/${detail.asset.id}/edit`)">编辑资产</button>
    </div>

    <AppConfirmDialog
      v-model:open="confirmOpen"
      title="删除这条资产记录？"
      message="删除后图片和记录都会从当前浏览器移除，建议先导出备份。"
      confirm-text="确认删除"
      danger
      @confirm="removeAsset"
    />
  </AppPageContainer>
</template>

<style scoped>
.detail-hero {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: end;
  margin-bottom: 1rem;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(241, 244, 250, 0.95));
}

.hero-note {
  margin: 0.55rem 0 0;
  color: var(--color-text-muted);
}

.hero-metric {
  display: grid;
  gap: 0.35rem;
  text-align: right;
}

.hero-metric span {
  color: var(--color-text-muted);
}

.hero-metric strong {
  color: var(--color-primary);
  font-size: clamp(1.6rem, 3vw, 2rem);
}

.detail-grid {
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
}

.detail-card {
  display: grid;
  gap: 1rem;
}

.kicker {
  margin: 0;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.82rem;
}

h3,
.note-text,
dl,
dt,
dd {
  margin: 0;
}

dl {
  display: grid;
  gap: 0.75rem;
}

dl div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

dt {
  color: var(--color-text-muted);
}

dd {
  text-align: right;
}

.detail-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1rem;
}

@media (min-width: 960px) {
  .detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .detail-hero {
    flex-direction: column;
    align-items: start;
  }

  .hero-metric {
    text-align: left;
  }
}
</style>
