import { assetRepository } from '../db/assetRepository'
import { imageRepository } from '../db/imageRepository'
import { settingsRepository } from '../db/settingsRepository'
import { downloadTextFile } from '../../utils/file'

export async function exportBackup() {
  const [assets, images, settings] = await Promise.all([
    assetRepository.list(),
    imageRepository.exportAll(),
    settingsRepository.get(),
  ])

  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    assets,
    images: await Promise.all(
      images.map(async (image) => ({
        ...image,
        blob: await blobToBase64(image.blob),
      })),
    ),
    settings,
  }

  downloadTextFile(`asset-backup-${Date.now()}.json`, JSON.stringify(payload, null, 2))
}

async function blobToBase64(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}
