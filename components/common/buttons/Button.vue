<template>
  <button
      class="main-button"
      :class="[
      buttonType,
      `size-${size}`
      ]"
  >
    <slot name="leftIcon"/>
    <slot v-if="$slots.default"/>
    <span v-else-if="buttonText">{{ buttonText }}</span>
    <slot name="rightIcon"/>
    <Icon v-if="icon" :name="icon" :wght="iconWght"/>
  </button>
</template>

<script setup>
const props = defineProps({
  buttonText: String,
  buttonType: {
    type: String,
    default: "default",
  },
  loading: Boolean,
  icon: [String, Boolean],
  iconWght: {
    type: [String, Number],
    default: 300
  },
  size: {
    type: String,
    default: 'm',
  }
})
</script>

<style lang="scss" scoped>
.main-button {
  padding: size(12px) size(16px);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: size(8px);
  flex-shrink: 0;
  width: fit-content;
  min-height: size(4px);
  height: fit-content;
  background-color: $orange;
  border-radius: size(99px);
  font-weight: 500;
  font-size: size(20px);
  color: #fff;
  cursor: pointer;
  transition: all .2s ease-in-out;
  &:disabled {
    opacity: .5;
  }
  &.size-l {
    padding: size(20px) size(20px);
    min-height: size(66px);
  }
  &.white {
    background-color: #fff;
    color: $black;
    border: 1px solid #fff;
  }
  &.outline {
    background-color: transparent;
    color: #fff;
    border: 1px solid #fff;
    font-weight: 500;
  }
  &.event-none {
    pointer-events: none;
  }
  &.a-w-content {
    width: fit-content;
  }
}

@media (max-width: 768px) {
  .main-button {
    font-size: size(16px);
    &.size-l {
      padding: size(16px) size(16px);
      min-height: size(56px);
      font-size: size(16px);
    }
  }
}
</style>