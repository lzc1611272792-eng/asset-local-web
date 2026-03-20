<script setup lang="ts">
import type { AssetListItem } from '../../types/asset'
import { getAssetTypeLabel } from '../../utils/assetDisplay'
import { formatCurrency } from '../../utils/currency'
import { formatDate, formatHoldingMonths } from '../../utils/date'
import AssetValueBadge from './AssetValueBadge.vue'

defineProps<{
  asset: AssetListItem
}>()

const emit = defineEmits<{
  click: [id: string]
}>()
</script>

<template>
  <article class="asset-card card" @click="emit('click', asset.id)">
    <img v-if="asset.coverImageUrl" :src="asset.coverImageUrl" :alt="asset.name" />
    <div v-else class="asset-placeholder">{{ asset.name.slice(0, 1) }}</div>
    <div class="asset-card__body">
      <div class="asset-card__heading">
        <div>
          <h3>{{ asset.name }}</h3>
          <p>{{ formatDate(asset.purchaseDate) }} · {{ formatHoldingMonths(asset.holdingMonths) }}</p>
        </div>
        <strong>{{ formatCurrency(asset.purchasePrice) }}</strong>
      </div>
      <div class="asset-card__meta">
        <span class="type-pill">{{ getAssetTypeLabel(asset.type) }}</span>
        <AssetValueBadge :purchase-price="asset.purchasePrice" :current-value="asset.currentValue" :depreciation-method="asset.depreciationMethod" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.asset-card {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 1rem;
  cursor: pointer;
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.asset-card:hover {
  transform: translateY(-2px);
}

img,
.asset-placeholder {
  width: 88px;
  height: 88px;
  object-fit: cover;
  border-radius: 1.25rem;
}

.asset-placeholder {
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #f1f4fa, #fff1e5);
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-primary);
}

.asset-card__body,
.asset-card__heading {
  display: grid;
  gap: 0.75rem;
}

.asset-card__heading {
  grid-template-columns: 1fr auto;
  align-items: start;
}

h3,
p,
strong {
  margin: 0;
}

p {
  color: var(--color-text-muted);
}

strong {
  color: var(--color-primary);
}

.asset-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

.type-pill {
  display: inline-flex;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  background: var(--color-soft-fill);
  color: var(--color-primary);
  font-size: 0.875rem;
}
</style>
