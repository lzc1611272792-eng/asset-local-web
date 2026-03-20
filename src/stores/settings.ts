import { reactive, readonly } from 'vue'
import { settingsRepository } from '../services/db/settingsRepository'
import { defaultSettings, type AppSettings } from '../types/settings'

const state = reactive({
  settings: defaultSettings as AppSettings,
  loaded: false,
})

export function useSettingsStore() {
  async function load() {
    state.settings = await settingsRepository.get()
    state.loaded = true
  }

  async function save(settings: AppSettings) {
    state.settings = await settingsRepository.save(settings)
  }

  return {
    state: readonly(state),
    load,
    save,
  }
}
