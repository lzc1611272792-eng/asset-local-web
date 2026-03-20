import type { AssetFormModel } from '../../types/asset'

export function validateAssetForm(model: AssetFormModel) {
  const errors: Record<string, string> = {}

  if (!model.name.trim()) errors.name = '请填写资产名称'
  if (!model.purchasePrice || model.purchasePrice <= 0) errors.purchasePrice = '请输入正确的购买金额'
  if (!model.purchaseDate) errors.purchaseDate = '请选择购买日期'
  if (model.quantity <= 0) errors.quantity = '数量至少为 1'

  if (model.depreciationMethod === 'straight-line' && (!model.usefulLifeYears || model.usefulLifeYears <= 0)) {
    errors.usefulLifeYears = '请输入使用年限'
  }

  if (model.depreciationMethod === 'manual-rate' && (!model.manualAnnualRate || model.manualAnnualRate <= 0)) {
    errors.manualAnnualRate = '请输入年折旧率'
  }

  return errors
}
