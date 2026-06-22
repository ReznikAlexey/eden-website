<script setup>
defineProps({
  name: String,
})
</script>

<template>
  <span class="material-symbols-rounded">{{name}}</span>
</template>

<style scoped lang="scss">
@media (max-width: 768px) {
  .mob-s {
    font-size: size(18px);
  }
}
</style>