import { defaultSettings, type AppSettings } from '../../types/settings'
import { STORE_NAMES, requestToPromise, withStore } from './indexedDb'

export const settingsRepository = {
  async get() {
    return withStore<AppSettings>(STORE_NAMES.settings, 'readwrite', async (store) => {
      const record = await requestToPromise(store.get(defaultSettings.id))
      if (!record) {
        await requestToPromise(store.put(defaultSettings))
        return defaultSettings
      }
      return record
    })
  },
  async save(settings: AppSettings) {
    return withStore(STORE_NAMES.settings, 'readwrite', async (store) => {
      await requestToPromise(store.put(settings))
      return settings
    })
  },
}
