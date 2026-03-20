export interface AssetStats {
  totalPurchaseValue: number
  totalCurrentValue: number
  assetCount: number
  groupedByType: Array<{
    type: string
    totalPurchaseValue: number
    totalCurrentValue: number
    count: number
  }>
  latestAssets: Array<{
    id: string
    name: string
    purchaseDate: string
  }>
}
