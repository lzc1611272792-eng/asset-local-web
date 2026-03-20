import type { DepreciationMethod } from './asset'

export interface AppSettings {
  id: 'app-settings'
  defaultDepreciationMethod: DepreciationMethod
  defaultUsefulLifeYears: number
  defaultResidualRate: number
  lastExportAt?: string
}

export const defaultSettings: AppSettings = {
  id: 'app-settings',
  defaultDepreciationMethod: 'straight-line',
  defaultUsefulLifeYears: 5,
  defaultResidualRate: 5,
}
