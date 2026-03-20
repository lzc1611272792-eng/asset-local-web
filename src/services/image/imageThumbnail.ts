import { fileToDataUrl } from './imageReader'

export async function createThumbnailDataUrl(file: Blob, size = 320) {
  const bitmap = await createImageBitmap(file)
  const ratio = size / Math.max(bitmap.width, bitmap.height)
  const width = Math.round(bitmap.width * ratio)
  const height = Math.round(bitmap.height * ratio)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')
  if (!context) return fileToDataUrl(file)
  context.drawImage(bitmap, 0, 0, width, height)

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/jpeg', 0.72)
  })

  bitmap.close()
  return fileToDataUrl(blob ?? file)
}
