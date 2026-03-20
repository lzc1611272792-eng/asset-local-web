import type { AssetItem } from '../../types/asset'
import { STORE_NAMES, requestToPromise, withStore } from './indexedDb'

export const assetRepository = {
  async list() {
    return withStore<AssetItem[]>(STORE_NAMES.assets, 'readonly', async (store) => {
      return requestToPromise(store.getAll())
    })
  },
  async get(id: string) {
    return withStore<AssetItem | undefined>(STORE_NAMES.assets, 'readonly', async (store) => {
      return requestToPromise(store.get(id))
    })
  },
  async save(asset: AssetItem) {
    return withStore(STORE_NAMES.assets, 'readwrite', async (store) => {
      await requestToPromise(store.put(asset))
      return asset
    })
  },
  async remove(id: string) {
    return withStore(STORE_NAMES.assets, 'readwrite', async (store) => {
      await requestToPromise(store.delete(id))
    })
  },
  async replaceAll(assets: AssetItem[]) {
    return withStore(STORE_NAMES.assets, 'readwrite', async (store) => {
      await requestToPromise(store.clear())
      await Promise.all(assets.map((asset) => requestToPromise(store.put(asset))))
    })
  },
}
