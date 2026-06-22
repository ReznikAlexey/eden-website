<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  }
})

const activeIndex = ref(null)
const itemRefs = ref([])
const { observe } = useScrollReveal()
onMounted(() => observe(itemRefs.value))

function toggle(index) {
  activeIndex.value = activeIndex.value === index ? null : index
}

function onEnter(el, done) {
  el.style.height = '0'
  el.offsetHeight
  el.style.height = el.scrollHeight + 'px'
  el.addEventListener('transitionend', done, { once: true })
}

function onAfterEnter(el) {
  el.style.height = 'auto'
}

function onLeave(el, done) {
  el.style.height = el.scrollHeight + 'px'
  el.offsetHeight
  el.style.height = '0'
  el.addEventListener('transitionend', done, { once: true })
}

function onAfterLeave(el) {
  el.style.height = ''
}
</script>

<template>
  <div class="accordions">
    <div
      v-for="(item, index) in items"
      :key="index"
      :ref="el => { if (el) itemRefs[index] = el }"
      class="accordion-item"
    >
      <button class="accordion-header" @click="toggle(index)">
        <span class="text-xxxxl color-black2 accordion-title">{{ item.title }}</span>
        <span
          class="material-symbols-rounded accordion-icon color-orange"
          :class="{ 'is-active': activeIndex === index }"
        >add</span>
      </button>
      <Transition
        :css="false"
        @enter="onEnter"
        @after-enter="onAfterEnter"
        @leave="onLeave"
        @after-leave="onAfterLeave"
      >
        <div v-if="activeIndex === index" class="accordion-body">
          <p class="text-xxl color-darkGrey accordion-content">{{ item.content }}</p>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.accordions {
  width: 100%;
}
.accordion-item {
  opacity: 0;
  transform: translateX(-28px);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;

  &::before {
    content: '';
    display: block;
    height: 1px;
    background: $grey;
    transform: scaleX(0);
    transform-origin: center;
    transition: transform 0.6s ease .2s;
  }
}

.accordion-item.is-visible {
  opacity: 1;
  transform: translateX(0);

  &::before {
    transform: scaleX(1);
  }
}

.accordion-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  column-gap: size(24px);
  padding: size(32px) 0;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  color: inherit;
}
.accordion-title {
  flex: 1;
  line-height: 1.05;
  transition: color 0.25s ease;
}
.accordion-icon {
  font-size: size(48px);
  flex-shrink: 0;
  user-select: none;
  transition: transform 0.4s ease;
  &.is-active {
    transform: rotate(45deg);
  }
}
.accordion-body {
  overflow: hidden;
  transition: height 0.4s ease;
}
.accordion-content {
  padding-bottom: size(32px);
  opacity: 0.65;
  max-width: 75%;
  line-height: 1.45;
}

@media (prefers-reduced-motion: reduce) {
  .accordion-item,
  .accordion-item.is-visible {
    opacity: 1;
    transform: none;
    transition: none;
    &::before { transition: none; transform: scaleX(1); }
  }
}

@media (max-width: 768px) {
  .accordion-header {
    column-gap: size(12px);
    padding: size(16px) 0;
  }
  .accordion-icon {
    font-size: size(48px);
  }
  .accordion-content {
    padding-bottom: size(24px);
    max-width: 90%;
  }
}

@media (hover: hover) {
  .accordion-header:hover .accordion-title {
    color: #f54900;
  }
}
</style>
