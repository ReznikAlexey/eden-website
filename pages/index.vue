<script setup>
const { t } = useI18n()

usePageSeo({
  title: computed(() => t('homeSeo.title')),
  description: computed(() => t('homeSeo.description')),
})
</script>

<template>
  <WelcomeSecction/>
  <OrganizationsSecction/>
  <WeProvideSection/>
  <OurCasesSection/>
  <BottomMenu/>
</template>

<style scoped lang="scss">

</style>