<script setup lang="ts">
import type { AssetFormModel } from '../../types/asset'
import type { AppSettings } from '../../types/settings'
import AssetImagePicker from './AssetImagePicker.vue'
import AssetImagePreview from './AssetImagePreview.vue'

const props = defineProps<{
  modelValue: AssetFormModel
  mode: 'create' | 'edit'
  submitting?: boolean
  settings?: AppSettings
  errors?: Partial<Record<string, string>>
}>()

const emit = defineEmits<{
  'update:modelValue': [value: AssetFormModel]
  submit: []
  cancel: []
  imageSelect: [files: File[]]
  imageRemove: [id: string]
}>()

function updateField<K extends keyof AssetFormModel>(key: K, value: AssetFormModel[K]) {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value,
  })
}
</script>

<template>
  <form class="form-layout" @submit.prevent="emit('submit')">
    <AssetImagePicker @select="emit('imageSelect', $event)" />
    <AssetImagePreview :images="modelValue.images" editable @remove="emit('imageRemove', $event)" />

    <section class="card form-section two-column">
      <label>
        <span>资产名称</span>
        <input :value="modelValue.name" placeholder="例如：iPhone 15 Pro" @input="updateField('name', ($event.target as HTMLInputElement).value)" />
        <small v-if="errors?.name">{{ errors.name }}</small>
      </label>

      <label>
        <span>资产类型</span>
        <select :value="modelValue.type" @change="updateField('type', ($event.target as HTMLSelectElement).value as AssetFormModel['type'])">
          <option value="electronics">电子产品</option>
          <option value="appliance">家电</option>
          <option value="furniture">家具</option>
          <option value="vehicle">交通工具</option>
          <option value="luxury">贵重物品</option>
          <option value="other">其他</option>
        </select>
      </label>

      <label>
        <span>购买金额</span>
        <input type="number" min="0" :value="modelValue.purchasePrice ?? ''" @input="updateField('purchasePrice', Number(($event.target as HTMLInputElement).value) || null)" />
        <small v-if="errors?.purchasePrice">{{ errors.purchasePrice }}</small>
      </label>

      <label>
        <span>购买日期</span>
        <input type="date" :value="modelValue.purchaseDate" @input="updateField('purchaseDate', ($event.target as HTMLInputElement).value)" />
        <small v-if="errors?.purchaseDate">{{ errors.purchaseDate }}</small>
      </label>

      <label>
        <span>品牌</span>
        <input :value="modelValue.brand" @input="updateField('brand', ($event.target as HTMLInputElement).value)" />
      </label>

      <label>
        <span>型号</span>
        <input :value="modelValue.model" @input="updateField('model', ($event.target as HTMLInputElement).value)" />
      </label>

      <label>
        <span>数量</span>
        <input type="number" min="1" :value="modelValue.quantity" @input="updateField('quantity', Number(($event.target as HTMLInputElement).value) || 1)" />
        <small v-if="errors?.quantity">{{ errors.quantity }}</small>
      </label>

      <label>
        <span>折旧方式</span>
        <select :value="modelValue.depreciationMethod" @change="updateField('depreciationMethod', ($event.target as HTMLSelectElement).value as AssetFormModel['depreciationMethod'])">
          <option value="none">不折旧</option>
          <option value="straight-line">直线折旧</option>
          <option value="manual-rate">自定义年折旧率</option>
        </select>
      </label>

      <label v-if="modelValue.depreciationMethod === 'straight-line'">
        <span>使用年限</span>
        <input type="number" min="1" :value="modelValue.usefulLifeYears ?? settings?.defaultUsefulLifeYears ?? 5" @input="updateField('usefulLifeYears', Number(($event.target as HTMLInputElement).value) || null)" />
        <small v-if="errors?.usefulLifeYears">{{ errors.usefulLifeYears }}</small>
      </label>

      <label>
        <span>残值率（%）</span>
        <input type="number" min="0" max="100" :value="modelValue.residualRate ?? settings?.defaultResidualRate ?? 5" @input="updateField('residualRate', Number(($event.target as HTMLInputElement).value) || 0)" />
      </label>

      <label v-if="modelValue.depreciationMethod === 'manual-rate'">
        <span>年折旧率（%）</span>
        <input type="number" min="1" max="100" :value="modelValue.manualAnnualRate ?? ''" @input="updateField('manualAnnualRate', Number(($event.target as HTMLInputElement).value) || null)" />
        <small v-if="errors?.manualAnnualRate">{{ errors.manualAnnualRate }}</small>
      </label>

      <label class="full-width">
        <span>备注</span>
        <textarea rows="4" :value="modelValue.note" @input="updateField('note', ($event.target as HTMLTextAreaElement).value)" />
      </label>
    </section>

    <div class="sticky-actions">
      <button type="button" class="ghost-button" @click="emit('cancel')">取消</button>
      <button type="submit" class="primary-button" :disabled="submitting">
        {{ mode === 'create' ? '保存资产' : '保存修改' }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.form-layout {
  display: grid;
  gap: 1rem;
}

.form-section {
  display: grid;
  gap: 1rem;
}

.two-column {
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

label {
  display: grid;
  gap: 0.45rem;
}

label.full-width {
  grid-column: 1 / -1;
}

span {
  font-weight: 600;
}

small {
  color: var(--color-danger);
}

.sticky-actions {
  position: sticky;
  bottom: 0.75rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 1.25rem;
  background: rgba(251, 250, 247, 0.94);
  backdrop-filter: blur(12px);
}
</style>
