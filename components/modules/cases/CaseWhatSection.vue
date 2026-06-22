<script setup>
defineProps({
  content: { type: Object, required: true },
})

const { t } = useI18n()
</script>

<template>
  <section class="case-what">
    <div class="container">
      <div class="flex-col-mmxl">
        <p class="title-xl color-lightGrey2">{{ t('casePage.whatWeDid') }}</p>
        <div class="flex-col-mmxl">
          <div class="hr"/>
          <div class="flex-col-mmxl">
            <h2 class="text-xxxxl">{{ t('casePage.challenge') }}</h2>
            <p class="color-lightGrey2 text-xxl">{{ content.challenge }}</p>
          </div>
          <div class="hr"/>
          <div class="flex-col-mmxl">
            <h2 class="text-xxxxl">{{ t('casePage.solution') }}</h2>
            <p class="color-lightGrey2 text-xxl" v-html="content.solution"/>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.case-what {
  background: $black2;
  border-radius: size(90px) size(90px) 0 0;
  padding: size(140px) 0;
  position: relative;
  z-index: 1;
  margin-top: size(-90px);
}

.case-what-label {
  font-size: size(16px);
  font-weight: 500;
  color: #9C9B9B;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: size(80px);
}

.case-what-blocks {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: size(60px);
}

.case-what-text {
  font-size: size(32px);
  font-weight: 400;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.4;
  letter-spacing: -0.3px;
}

@media (max-width: 768px) {
  .case-what {
    padding: size(48px) 0;
    border-radius: size(24px) size(24px) 0 0;
    margin-top: size(-24px);
  }

  .case-what-label {
    font-size: size(13px);
    margin-bottom: size(48px);
  }

  .case-what-blocks {
    grid-template-columns: 1fr;
    gap: size(48px);
  }

  .case-what-heading {
    font-size: size(36px);
    margin-bottom: size(20px);
  }

  .case-what-text {
    font-size: size(18px);
  }
}
</style>