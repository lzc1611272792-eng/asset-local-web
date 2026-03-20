<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppConfirmDialog from '../../components/common/AppConfirmDialog.vue'
import AppHeader from '../../components/common/AppHeader.vue'
import AppPageContainer from '../../components/layout/AppPageContainer.vue'
import { exportBackup } from '../../services/backup/exportJson'
import { importBackup } from '../../services/backup/importJson'
import { imageRepository } from '../../services/db/imageRepository'
import { useAssetStore } from '../../stores/asset'
import { useSettingsStore } from '../../stores/settings'
import { readJsonFile } from '../../utils/file'

const assetStore = useAssetStore()
const settingsStore = useSettingsStore()
const confirmOpen = ref(false)
const notice = ref('')

onMounted(async () => {
  await settingsStore.load()
  await assetStore.load()
})

async function onExport() {
  await exportBackup()
  notice.value = '已导出 JSON 备份文件。'
}

async function onImport(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const payload = await readJsonFile<any>(file)
  await importBackup(payload)
  await Promise.all([settingsStore.load(), assetStore.load()])
  notice.value = '已导入备份并刷新本地数据。'
  input.value = ''
}

async function clearLocalData() {
  await Promise.all(assetStore.assetList.value.map((item) => assetStore.removeAsset(item.id)))
  await imageRepository.clear()
  await assetStore.load()
  notice.value = '本地资产记录已清空。'
  confirmOpen.value = false
}
</script>

<template>
  <AppPageContainer>
    <AppHeader title="设置与备份" subtitle="默认折旧规则、导入导出与本地数据说明" />

    <section class="card settings-grid">
      <label>
        <span>默认折旧方式</span>
        <select
          :value="settingsStore.state.settings.defaultDepreciationMethod"
          @change="settingsStore.save({ ...settingsStore.state.settings, defaultDepreciationMethod: ($event.target as HTMLSelectElement).value as any })"
        >
          <option value="none">不折旧</option>
          <option value="straight-line">直线折旧</option>
          <option value="manual-rate">自定义年折旧率</option>
        </select>
      </label>

      <label>
        <span>默认使用年限</span>
        <input
          type="number"
          min="1"
          :value="settingsStore.state.settings.defaultUsefulLifeYears"
          @change="settingsStore.save({ ...settingsStore.state.settings, defaultUsefulLifeYears: Number(($event.target as HTMLInputElement).value) || 5 })"
        />
      </label>

      <label>
        <span>默认残值率（%）</span>
        <input
          type="number"
          min="0"
          max="100"
          :value="settingsStore.state.settings.defaultResidualRate"
          @change="settingsStore.save({ ...settingsStore.state.settings, defaultResidualRate: Number(($event.target as HTMLInputElement).value) || 0 })"
        />
      </label>
    </section>

    <section class="card settings-grid">
      <h3>数据管理</h3>
      <div class="actions-wrap">
        <button class="primary-button" @click="onExport">导出 JSON</button>
        <label class="ghost-button file-button">
          导入 JSON
          <input hidden type="file" accept="application/json" @change="onImport" />
        </label>
        <button class="ghost-button danger-text" @click="confirmOpen = true">清空本地数据</button>
      </div>
      <p class="notice">{{ notice || '数据仅保存在当前浏览器，建议定期导出备份。' }}</p>
    </section>

    <AppConfirmDialog
      v-model:open="confirmOpen"
      title="确认清空当前浏览器数据？"
      message="这会移除全部资产记录和本地图片，操作不可恢复。"
      confirm-text="确认清空"
      danger
      @confirm="clearLocalData"
    />
  </AppPageContainer>
</template>

<style scoped>
.settings-grid {
  display: grid;
  gap: 1rem;
  margin-bottom: 1rem;
}

label {
  display: grid;
  gap: 0.45rem;
}

h3,
.notice {
  margin: 0;
}

.notice {
  color: var(--color-text-muted);
}

.actions-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.file-button {
  cursor: pointer;
}

.danger-text {
  color: var(--color-danger);
}
</style>
