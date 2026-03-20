export type AssetType = 'electronics' | 'appliance' | 'furniture' | 'vehicle' | 'luxury' | 'other'

export type DepreciationMethod = 'none' | 'straight-line' | 'manual-rate'

export interface AssetImageRecord {
  id: string
  assetId: string
  name: string
  mimeType: string
  size: number
  blob: Blob
  thumbnailDataUrl?: string
  createdAt: string
}

export interface AssetItem {
  id: string
  name: string
  type: AssetType
  purchasePrice: number
  purchaseDate: string
  quantity: number
  brand: string
  model: string
  note: string
  depreciationMethod: DepreciationMethod
  usefulLifeYears: number | null
  residualRate: number | null
  manualAnnualRate: number | null
  imageIds: string[]
  createdAt: string
  updatedAt: string
}

export interface PendingAssetImage {
  id: string
  file?: File
  url: string
  name: string
  size?: number
  mimeType?: string
  blob?: Blob
}

export interface AssetFormModel {
  name: string
  type: AssetType
  purchasePrice: number | null
  purchaseDate: string
  quantity: number
  brand: string
  model: string
  note: string
  depreciationMethod: DepreciationMethod
  usefulLifeYears: number | null
  residualRate: number | null
  manualAnnualRate: number | null
  images: PendingAssetImage[]
}

export interface AssetListItem extends AssetItem {
  coverImageUrl?: string
  currentValue: number
  holdingMonths: number
}

export interface AssetFilterState {
  type: 'all' | AssetType
}

export type AssetSortValue =
  | 'purchaseDate_desc'
  | 'purchaseDate_asc'
  | 'purchasePrice_desc'
  | 'purchasePrice_asc'
  | 'updatedAt_desc'

export interface OptionItem<T = string> {
  label: string
  value: T
}
