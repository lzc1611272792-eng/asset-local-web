import type { AssetImageRecord } from '../../types/asset'
import { STORE_NAMES, requestToPromise, withStore } from './indexedDb'

export const imageRepository = {
  async listByAssetId(assetId: string) {
    return withStore<AssetImageRecord[]>(STORE_NAMES.images, 'readonly', async (store) => {
      const all = await requestToPromise(store.getAll())
      return all.filter((item) => item.assetId === assetId)
    })
  },
  async saveMany(images: AssetImageRecord[]) {
    return withStore(STORE_NAMES.images, 'readwrite', async (store) => {
      await Promise.all(images.map((image) => requestToPromise(store.put(image))))
    })
  },
  async removeMany(ids: string[]) {
    return withStore(STORE_NAMES.images, 'readwrite', async (store) => {
      await Promise.all(ids.map((id) => requestToPromise(store.delete(id))))
    })
  },
  async clear() {
    return withStore(STORE_NAMES.images, 'readwrite', async (store) => {
      await requestToPromise(store.clear())
    })
  },
  async exportAll() {
    return withStore<AssetImageRecord[]>(STORE_NAMES.images, 'readonly', async (store) => {
      return requestToPromise(store.getAll())
    })
  },
  async replaceAll(images: AssetImageRecord[]) {
    return withStore(STORE_NAMES.images, 'readwrite', async (store) => {
      await requestToPromise(store.clear())
      await Promise.all(images.map((image) => requestToPromise(store.put(image))))
    })
  },
}
