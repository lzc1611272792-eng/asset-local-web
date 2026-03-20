import { reactive, readonly } from 'vue'

const state = reactive({
  busy: false,
})

export function useUiStore() {
  function setBusy(value: boolean) {
    state.busy = value
  }

  return {
    state: readonly(state),
    setBusy,
  }
}
