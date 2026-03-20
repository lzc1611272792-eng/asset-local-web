import type { AssetImageRecord, AssetItem } from '../../types/asset'
import type { AppSettings } from '../../types/settings'
import { assetRepository } from '../db/assetRepository'
import { imageRepository } from '../db/imageRepository'
import { settingsRepository } from '../db/settingsRepository'

interface BackupPayload {
  version: number
  assets: AssetItem[]
  images: Array<Omit<AssetImageRecord, 'blob'> & { blob: string }>
  settings: AppSettings
}

export async function importBackup(payload: BackupPayload) {
  const images = await Promise.all(
    payload.images.map(async (image) => ({
      ...image,
      blob: await dataUrlToBlob(image.blob),
    })),
  )

  await Promise.all([
    assetRepository.replaceAll(payload.assets),
    imageRepository.replaceAll(images),
    settingsRepository.save(payload.settings),
  ])
}

async function dataUrlToBlob(dataUrl: string) {
  const response = await fetch(dataUrl)
  return response.blob()
}
