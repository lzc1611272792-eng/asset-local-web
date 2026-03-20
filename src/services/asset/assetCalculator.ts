import type { AssetItem } from '../../types/asset'
import { getMonthDifference } from '../../utils/date'

export function calculateCurrentValue(asset: AssetItem) {
  const months = getMonthDifference(asset.purchaseDate)
  const years = months / 12

  if (asset.depreciationMethod === 'none') {
    return asset.purchasePrice
  }

  if (asset.depreciationMethod === 'manual-rate' && asset.manualAnnualRate) {
    const currentValue = asset.purchasePrice * Math.max(0, 1 - asset.manualAnnualRate / 100 * years)
    return Math.max(currentValue, getResidualValue(asset))
  }

  if (asset.depreciationMethod === 'straight-line' && asset.usefulLifeYears) {
    const residualValue = getResidualValue(asset)
    const yearlyDepreciation = (asset.purchasePrice - residualValue) / asset.usefulLifeYears
    const currentValue = asset.purchasePrice - yearlyDepreciation * years
    return Math.max(currentValue, residualValue)
  }

  return asset.purchasePrice
}

export function getResidualValue(asset: AssetItem) {
  return asset.purchasePrice * ((asset.residualRate ?? 0) / 100)
}
