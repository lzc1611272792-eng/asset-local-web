import { reactive, watch } from 'vue'
import type { AssetFormModel } from '../types/asset'
import { validateAssetForm } from '../services/asset/assetValidator'

export function useAssetForm(initial: AssetFormModel) {
  const model = reactive<AssetFormModel>({ ...initial, images: [...initial.images] })
  const errors = reactive<Record<string, string>>({})

  watch(
    () => ({ ...model }),
    () => {
      Object.keys(errors).forEach((key) => delete errors[key])
    },
    { deep: true },
  )

  function submit() {
    const nextErrors = validateAssetForm(model)
    Object.keys(errors).forEach((key) => delete errors[key])
    Object.assign(errors, nextErrors)
    return { valid: Object.keys(nextErrors).length === 0, model }
  }

  return {
    model,
    errors,
    submit,
  }
}
