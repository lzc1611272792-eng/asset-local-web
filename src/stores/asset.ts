import { computed, reactive, readonly } from 'vue'
import { assetRepository } from '../services/db/assetRepository'
import { imageRepository } from '../services/db/imageRepository'
import { calculateCurrentValue } from '../services/asset/assetCalculator'
import { compressImage } from '../services/image/imageCompressor'
import { createThumbnailDataUrl } from '../services/image/imageThumbnail'
import type { AssetFormModel, AssetImageRecord, AssetItem, AssetListItem, PendingAssetImage } from '../types/asset'
import { createId } from '../utils/id'
import { getMonthDifference } from '../utils/date'

const state = reactive({
  assets: [] as AssetItem[],
  coverMap: {} as Record<string, string>,
  loading: false,
})

export function createEmptyAssetForm(defaults?: { depreciationMethod: AssetItem['depreciationMethod']; usefulLifeYears: number; residualRate: number }): AssetFormModel {
  return {
    name: '',
    type: 'electronics',
    purchasePrice: null,
    purchaseDate: new Date().toISOString().slice(0, 10),
    quantity: 1,
    brand: '',
    model: '',
    note: '',
    depreciationMethod: defaults?.depreciationMethod ?? 'straight-line',
    usefulLifeYears: defaults?.usefulLifeYears ?? 5,
    residualRate: defaults?.residualRate ?? 5,
    manualAnnualRate: null,
    images: [],
  }
}

export function useAssetStore() {
  const assetList = computed<AssetListItem[]>(() =>
    state.assets.map((asset) => ({
      ...asset,
      currentValue: calculateCurrentValue(asset),
      holdingMonths: getMonthDifference(asset.purchaseDate),
      coverImageUrl: state.coverMap[asset.id],
    })),
  )

  async function load() {
    state.loading = true
    try {
      state.assets = await assetRepository.list()
      const coverEntries = await Promise.all(
        state.assets.map(async (asset) => {
          const images = await imageRepository.listByAssetId(asset.id)
          return [asset.id, images[0]?.thumbnailDataUrl ?? ''] as const
        }),
      )
      state.coverMap = Object.fromEntries(coverEntries)
    } finally {
      state.loading = false
    }
  }

  function toFormModel(asset: AssetItem, images: PendingAssetImage[]): AssetFormModel {
    return {
      name: asset.name,
      type: asset.type,
      purchasePrice: asset.purchasePrice,
      purchaseDate: asset.purchaseDate,
      quantity: asset.quantity,
      brand: asset.brand,
      model: asset.model,
      note: asset.note,
      depreciationMethod: asset.depreciationMethod,
      usefulLifeYears: asset.usefulLifeYears,
      residualRate: asset.residualRate,
      manualAnnualRate: asset.manualAnnualRate,
      images,
    }
  }

  async function getAsset(id: string) {
    const asset = state.assets.find((item) => item.id === id) ?? await assetRepository.get(id)
    if (!asset) return null
    const imageRecords = await imageRepository.listByAssetId(id)
    const images = imageRecords.map((image) => ({
      id: image.id,
      url: image.thumbnailDataUrl ?? URL.createObjectURL(image.blob),
      name: image.name,
      mimeType: image.mimeType,
      size: image.size,
      blob: image.blob,
    }))
    return {
      asset,
      images,
      form: toFormModel(asset, images),
    }
  }

  async function saveAsset(form: AssetFormModel, assetId?: string) {
    const now = new Date().toISOString()
    const id = assetId ?? createId('asset')
    const existing = assetId ? await assetRepository.get(assetId) : undefined
    const previousImageIds = existing?.imageIds ?? []
    const preparedImages = await prepareImages(id, form.images)

    const asset: AssetItem = {
      id,
      name: form.name.trim(),
      type: form.type,
      purchasePrice: Number(form.purchasePrice ?? 0),
      purchaseDate: form.purchaseDate,
      quantity: form.quantity,
      brand: form.brand.trim(),
      model: form.model.trim(),
      note: form.note.trim(),
      depreciationMethod: form.depreciationMethod,
      usefulLifeYears: form.depreciationMethod === 'straight-line' ? form.usefulLifeYears : null,
      residualRate: form.residualRate,
      manualAnnualRate: form.depreciationMethod === 'manual-rate' ? form.manualAnnualRate : null,
      imageIds: preparedImages.map((image) => image.id),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    }

    await assetRepository.save(asset)
    await imageRepository.removeMany(previousImageIds.filter((imageId) => !asset.imageIds.includes(imageId)))
    await imageRepository.saveMany(preparedImages)
    await load()
    return id
  }

  async function removeAsset(id: string) {
    const asset = await assetRepository.get(id)
    if (!asset) return
    await Promise.all([assetRepository.remove(id), imageRepository.removeMany(asset.imageIds)])
    await load()
  }

  return {
    state: readonly(state),
    assetList,
    load,
    getAsset,
    saveAsset,
    removeAsset,
  }
}

async function prepareImages(assetId: string, images: PendingAssetImage[]) {
  const prepared: AssetImageRecord[] = []

  for (const image of images) {
    const blob = image.blob ?? image.file
    if (!blob) continue
    const compressed = image.file ? await compressImage(image.file) : blob
    const thumbnailDataUrl = await createThumbnailDataUrl(compressed)
    prepared.push({
      id: image.id,
      assetId,
      name: image.name,
      mimeType: image.mimeType ?? compressed.type,
      size: compressed.size,
      blob: compressed,
      thumbnailDataUrl,
      createdAt: new Date().toISOString(),
    })
  }

  return prepared
}
