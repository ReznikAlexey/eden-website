<script setup>
defineProps({
  content: { type: Object, required: true },
  caseData: { type: Object, required: true },
})
</script>

<template>
  <section class="case-hero">
    <div class="container">
      <div class="case-hero-content">
        <div class="case-hero-text">
          <h1 class="title-xl color-black2">{{ content.title }}</h1>
          <p class="case-hero-desc">{{ content.description }}</p>
        </div>
        <div class="case-hero-image-wrap">
          <NuxtImg
            provider="none"
            :src="caseData.mainImg.src"
            :width="caseData.mainImg.width"
            :height="caseData.mainImg.height"
            :alt="content.title"
            class="case-hero-img"
            loading="eager"
            fetchpriority="high"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.case-hero {
  padding-top: size(112px);
  padding-bottom: size(90px);
  overflow: hidden;
  position: relative;
  background: #E9E9E9;
}
.case-hero-text {
  padding-right: size(20px);
  display: flex;
  flex-direction: column;
  width: 45%;
}

.case-hero-desc {
  font-size: size(32px);
  font-weight: 400;
  color: $grey2;
  line-height: 1.3;
  letter-spacing: -0.5px;
}

.case-hero-image-wrap {
  width: size(704px);
  height: size(528px);
  align-self: flex-end;
}

.case-hero-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.case-hero-content {
  display: flex;
  align-items: center;
  height: size(580px);
}

@media (max-width: 768px) {
  .case-hero {
    padding-bottom: 0;
    padding-top: size(105px);
    height: auto;
    min-height: auto;
  }

  .case-hero-container {
    padding-top: size(120px);
  }

  .case-hero-text {
    gap: size(8px);
    max-width: 100%;
    width: 100%;
    padding-right: 0;
  }

  .case-hero-desc {
    font-size: size(20px);
  }

  .case-hero-image-wrap {
    width: 100%;
    height: size(260px);
    top: auto;
    bottom: 0;
  }

  .case-hero-content {
    padding-bottom: size(20px);
    gap: size(8px);
    flex-direction: column;
    align-items: flex-start;
    height: unset;
  }
}
</style>