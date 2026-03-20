<script setup lang="ts">
interface PreviewImageItem {
  id: string
  url: string
  name?: string
}

defineProps<{
  images: PreviewImageItem[]
  editable?: boolean
}>()

const emit = defineEmits<{
  remove: [id: string]
}>()
</script>

<template>
  <div v-if="images.length" class="preview-grid">
    <article v-for="image in images" :key="image.id" class="preview-item card">
      <img :src="image.url" :alt="image.name ?? 'asset image'" />
      <button v-if="editable" class="ghost-button" @click="emit('remove', image.id)">删除</button>
    </article>
  </div>
</template>

<style scoped>
.preview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.preview-item {
  padding: 0.75rem;
}

img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 1rem;
  margin-bottom: 0.75rem;
}
</style>
