<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../../components/common/AppHeader.vue'
import AssetForm from '../../components/asset/AssetForm.vue'
import AppPageContainer from '../../components/layout/AppPageContainer.vue'
import { filesToPendingImages } from '../../composables/useImageUpload'
import { createEmptyAssetForm, useAssetStore } from '../../stores/asset'
import { useSettingsStore } from '../../stores/settings'
import { validateAssetForm } from '../../services/asset/assetValidator'

const router = useRouter()
const assetStore = useAssetStore()
const settingsStore = useSettingsStore()
const submitting = ref(false)

const form = ref(createEmptyAssetForm())
const errors = ref<Record<string, string>>({})

onMounted(async () => {
  await settingsStore.load()
  form.value = createEmptyAssetForm({
    depreciationMethod: settingsStore.state.settings.defaultDepreciationMethod,
    usefulLifeYears: settingsStore.state.settings.defaultUsefulLifeYears,
    residualRate: settingsStore.state.settings.defaultResidualRate,
  })
})

function onImageSelect(files: File[]) {
  form.value = {
    ...form.value,
    images: [...form.value.images, ...filesToPendingImages(files)],
  }
}

function onImageRemove(id: string) {
  form.value = {
    ...form.value,
    images: form.value.images.filter((image) => image.id !== id),
  }
}

async function onSubmit() {
  errors.value = validateAssetForm(form.value)
  if (Object.keys(errors.value).length) return

  submitting.value = true
  try {
    const id = await assetStore.saveAsset(form.value)
    router.replace(`/assets/${id}`)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <AppPageContainer>
    <AppHeader title="新增资产" subtitle="支持拍照上传或从设备选择图片" show-back @back="router.back()" />
    <AssetForm
      v-model="form"
      mode="create"
      :settings="settingsStore.state.settings"
      :errors="errors"
      :submitting="submitting"
      @submit="onSubmit"
      @cancel="router.back()"
      @image-select="onImageSelect"
      @image-remove="onImageRemove"
    />
  </AppPageContainer>
</template>
