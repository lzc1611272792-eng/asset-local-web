<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '../../components/common/AppHeader.vue'
import AssetForm from '../../components/asset/AssetForm.vue'
import AppPageContainer from '../../components/layout/AppPageContainer.vue'
import { filesToPendingImages } from '../../composables/useImageUpload'
import { createEmptyAssetForm, useAssetStore } from '../../stores/asset'
import { useSettingsStore } from '../../stores/settings'
import { validateAssetForm } from '../../services/asset/assetValidator'

const route = useRoute()
const router = useRouter()
const assetStore = useAssetStore()
const settingsStore = useSettingsStore()
const submitting = ref(false)
const loading = ref(true)

const form = ref(createEmptyAssetForm())
const errors = ref<Record<string, string>>({})

onMounted(async () => {
  await Promise.all([assetStore.load(), settingsStore.load()])
  const result = await assetStore.getAsset(String(route.params.id))
  if (!result) {
    router.replace('/')
    return
  }
  form.value = result.form
  loading.value = false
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
    const id = await assetStore.saveAsset(form.value, String(route.params.id))
    router.replace(`/assets/${id}`)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <AppPageContainer>
    <AppHeader title="编辑资产" subtitle="更新金额、图片和折旧规则" show-back @back="router.back()" />
    <p v-if="loading" class="card loading-text">正在读取资产信息...</p>
    <AssetForm
      v-else
      v-model="form"
      mode="edit"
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

<style scoped>
.loading-text {
  color: var(--color-text-muted);
}
</style>
