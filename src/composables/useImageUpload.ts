import type { PendingAssetImage } from '../types/asset'
import { createId } from '../utils/id'

export function filesToPendingImages(files: File[]) {
  return files.map<PendingAssetImage>((file) => ({
    id: createId('image'),
    file,
    url: URL.createObjectURL(file),
    name: file.name,
    size: file.size,
    mimeType: file.type,
  }))
}
