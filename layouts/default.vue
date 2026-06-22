<template>
  <div class="default-layout f-layout">
    <Header />
    <slot />
    <Footer />
  </div>
</template>

<script setup>
</script>

<style lang="scss">
.default-layout {
  .page-content {
    padding-top: size(96px);
    min-height: 100%;
  }
}
</style>
