<script setup>
import { getCaseBySlug } from '~/constants/cases'

const route = useRoute()
const { locale } = useI18n()

const caseData = getCaseBySlug(route.params.slug)

if (!caseData) {
  throw createError({ statusCode: 404, statusMessage: 'Case not found' })
}

const content = computed(() => caseData[locale.value] || caseData.ru)

usePageSeo({
  title: computed(() => `${content.value.title} — Eden`),
  description: computed(() => content.value.description),
  path: computed(() => `/cases/${route.params.slug}`),
})
</script>

<template>
  <div class="case-page">
    <CaseHeroSection :content="content" :case-data="caseData" />
    <CaseWhatSection :content="content" />
    <CaseGallerySection :case-data="caseData" />
  </div>
</template>

<style lang="scss" scoped>
.case-page {
  background-color: $black2;
}
</style>