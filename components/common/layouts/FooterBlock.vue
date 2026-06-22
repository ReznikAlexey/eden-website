<template>
  <div class="footer-block">
    <h3 class="footer-title">{{ title }}</h3>
    <div class="footer-block-content">
      <slot name="default"/>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
})
</script>

<style lang="scss" scoped>
.footer-block {
  display: flex;
  flex-direction: column;
  row-gap: size(16px);
}
.footer-title {
  color: #fff;
  font-size: size(24px);
  font-weight: 500;
  line-height: 133%;
}
@media (max-width: 768px) {
  .footer-title {
    font-size: size(20px);
    font-weight: 400;
  }

}
</style>
