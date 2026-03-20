<template>
  <main class="page-container">
    <slot />
  </main>
</template>

<style scoped>
.page-container {
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 1rem 1rem 6rem;
}

@media (min-width: 960px) {
  .page-container {
    padding: 2rem;
  }
}
</style>
