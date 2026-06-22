<script setup>
const clients = ['quick-money', 'freedom-credit', 'alfa-bank', 'bi-group', 'freedom-bank', 'qanat', 'tenge-da']
const loopClients = [...clients, ...clients]

const contentRef = ref(null)
const wrapperRef = ref(null)
const { observe } = useScrollReveal()
onMounted(() => observe(contentRef.value, wrapperRef.value))
</script>

<template>
  <section class="organizations-section">
    <div class="container">
      <div ref="contentRef" class="organizations-content">
        <p class="text-xxxxl text-c">Разрабатываем технологичные решения, которым доверяют ведущие организации</p>
      </div>
    </div>
    <div v-if="false" ref="wrapperRef" class="organizations-wrapper">
      <div class="organizations-track">
        <div
            v-for="(client, index) in loopClients"
            :key="index"
            class="organizations-item"
        >
          <img :src="`/images/clients/${client}.png`" :alt="client">
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.organizations-section {
  margin-top: size(-90px);
  padding: size(140px) 0 size(210px);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: size(100px);
  background-color: $black2;
  border-radius: size(90px) size(90px) 0 0;
  overflow: hidden;
}
.organizations-content {
  margin: 0 auto;
  width: 80%;
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 0.8s ease,
    transform 0.8s ease;

  &.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
}
.organizations-wrapper {
  margin: 0 auto;
  overflow: hidden;
  position: relative;
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.8s ease,
    transform 0.8s ease;
  transition-delay: 0.18s;

  &.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
  //&::before,
  //&::after {
  //  content: '';
  //  position: absolute;
  //  top: 0;
  //  width: size(140px);
  //  height: 100%;
  //  z-index: 2;
  //}
  //&::before {
  //  left: 0;
  //  background: linear-gradient(to right, #fff, transparent);
  //}
  //
  //&::after {
  //  right: 0;
  //  background: linear-gradient(to left, #fff, transparent);
  //}
}
.organizations-track {
  display: flex;
  flex-wrap: nowrap;
  width: max-content;
  animation: scroll 20s linear infinite;
  will-change: transform;
}
.organizations-item {
  margin-right: size(64px);
  flex: 0 0 auto;
  width: size(237px);
  height: size(64px);
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
  }
}

@keyframes scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .organizations-content,
  .organizations-wrapper {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

@media (max-width: 768px) {
  .organizations-section {
    margin-top: size(-32px);
    padding: size(37px) 0 size(82px);
    gap: size(64px);
    border-radius: size(32px) size(32px) 0 0;
  }
  .organizations-content {
    width: 90%;
  }
  .organizations-item {
    margin-right: size(64px);
    flex: 0 0 auto;
    width: size(237px);
    height: size(64px);
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
