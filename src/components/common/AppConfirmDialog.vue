<script setup lang="ts">
defineProps<{
  open: boolean
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
  confirm: []
  cancel: []
}>()
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="dialog-backdrop" @click="emit('update:open', false)">
      <div class="dialog card" @click.stop>
        <h3>{{ title }}</h3>
        <p>{{ message }}</p>
        <div class="dialog-actions">
          <button class="ghost-button" @click="emit('cancel'); emit('update:open', false)">
            {{ cancelText ?? '取消' }}
          </button>
          <button class="primary-button" :class="{ danger }" @click="emit('confirm')">
            {{ confirmText ?? '确认' }}
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.dialog-backdrop {
  position: fixed;
  inset: 0;
  background: var(--color-overlay);
  display: grid;
  place-items: center;
  padding: 1rem;
  z-index: 50;
}

.dialog {
  width: min(420px, 100%);
}

h3 {
  margin-top: 0;
}

p {
  color: var(--color-text-muted);
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

.danger {
  background: var(--color-danger);
}
</style>
