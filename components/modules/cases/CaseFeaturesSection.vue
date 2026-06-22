<script setup>
defineProps({
  content: { type: Object, required: true },
})

const { t } = useI18n()
</script>

<template>
  <section class="case-features">
    <div class="container">
      <div class="flex-col-mmxl">
        <p class="title-xl color-lightGrey2">{{ t('casePage.projectFeatures') }}</p>
        <p class="color-lightGrey3 text-xxl">{{ content.features }}</p>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.case-features {
  padding: size(140px) 0;
  background: $black2;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .case-features {
    padding: size(48px) 0;
  }
}
</style>