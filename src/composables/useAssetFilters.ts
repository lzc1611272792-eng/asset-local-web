import { computed, ref } from 'vue'
import type { AssetFilterState, AssetListItem, AssetSortValue } from '../types/asset'

export function useAssetFilters(assets: () => AssetListItem[]) {
  const query = ref('')
  const filters = ref<AssetFilterState>({ type: 'all' })
  const sort = ref<AssetSortValue>('updatedAt_desc')

  const filteredAssets = computed(() => {
    const lowerQuery = query.value.trim().toLowerCase()
    const result = assets()
      .filter((asset) => filters.value.type === 'all' || asset.type === filters.value.type)
      .filter((asset) => {
        if (!lowerQuery) return true
        return [asset.name, asset.brand, asset.model, asset.note]
          .join(' ')
          .toLowerCase()
          .includes(lowerQuery)
      })

    return result.sort((left, right) => compareAssets(left, right, sort.value))
  })

  return {
    query,
    filters,
    sort,
    filteredAssets,
  }
}

function compareAssets(left: AssetListItem, right: AssetListItem, sort: AssetSortValue) {
  switch (sort) {
    case 'purchaseDate_asc':
      return left.purchaseDate.localeCompare(right.purchaseDate)
    case 'purchaseDate_desc':
      return right.purchaseDate.localeCompare(left.purchaseDate)
    case 'purchasePrice_asc':
      return left.purchasePrice - right.purchasePrice
    case 'purchasePrice_desc':
      return right.purchasePrice - left.purchasePrice
    default:
      return right.updatedAt.localeCompare(left.updatedAt)
  }
}
