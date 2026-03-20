import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

export function useResponsive() {
  const width = ref(window.innerWidth)

  const onResize = () => {
    width.value = window.innerWidth
  }

  onMounted(() => {
    window.addEventListener('resize', onResize)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', onResize)
  })

  return {
    width,
    isDesktop: computed(() => width.value >= 960),
  }
}
