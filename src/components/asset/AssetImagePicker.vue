<script setup lang="ts">
withDefaults(
  defineProps<{
    accept?: string
    multiple?: boolean
    disabled?: boolean
  }>(),
  {
    accept: 'image/*',
  },
)

const emit = defineEmits<{
  select: [files: File[]]
  error: [message: string]
}>()

function onChange(event: Event) {
  const target = event.target as HTMLInputElement
  const files = Array.from(target.files ?? [])
  if (!files.length) return
  const invalid = files.find((file) => !file.type.startsWith('image/'))
  if (invalid) {
    emit('error', '只能上传图片文件')
    return
  }
  emit('select', files)
  target.value = ''
}
</script>

<template>
  <div class="image-picker card">
    <p>拍照或选择设备中的图片</p>
    <div class="image-actions">
      <label class="primary-button">
        拍照上传
        <input hidden type="file" accept="image/*" capture="environment" :disabled="disabled" @change="onChange" />
      </label>
      <label class="ghost-button">
        相册选择
        <input hidden type="file" :accept="accept" :multiple="multiple" :disabled="disabled" @change="onChange" />
      </label>
    </div>
  </div>
</template>

<style scoped>
.image-picker {
  display: grid;
  gap: 1rem;
}

p {
  margin: 0;
}

.image-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

label {
  cursor: pointer;
}
</style>
