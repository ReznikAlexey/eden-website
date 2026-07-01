<script setup>
import { SERVICES } from '~/constants/services'

const { t, locale } = useI18n()

const items = computed(() => SERVICES.map(item => item[locale.value] || item.ru))
</script>

<template>
  <section id="services" class="weProvide-section">
    <div class="weProvide-content">
      <div class="container">
        <div class="flex-col-xl">
          <h3 class="title-xl color-lightGrey2">{{ t('weProvideSection.title') }}</h3>
          <Accordions :items="items" />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.weProvide-section {
  background-color: $black2;
}
.weProvide-content {
  padding: size(70px) 0 size(40px);
  background-color: $lightGrey;
  border-radius: size(90px);
}
@media (max-width: 768px) {
  .weProvide-section {
    padding: 0;
  }
  .weProvide-content {
    padding: size(24px) 0 size(18px);
    border-radius: size(32px);
  }

}
</style>
