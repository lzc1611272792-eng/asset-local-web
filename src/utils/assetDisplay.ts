import type { AssetType, DepreciationMethod } from '../types/asset'

const assetTypeLabels: Record<AssetType, string> = {
  electronics: '电子产品',
  appliance: '家电',
  furniture: '家具',
  vehicle: '交通工具',
  luxury: '贵重物品',
  other: '其他',
}

const depreciationLabels: Record<DepreciationMethod, string> = {
  none: '不折旧',
  'straight-line': '直线折旧',
  'manual-rate': '自定义年折旧率',
}

export function getAssetTypeLabel(type: AssetType) {
  return assetTypeLabels[type] ?? '其他'
}

export function getDepreciationLabel(type: DepreciationMethod) {
  return depreciationLabels[type] ?? '未设置'
}
