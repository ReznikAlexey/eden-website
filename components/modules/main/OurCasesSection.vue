<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import { CASES } from '~/constants/cases'

const router = useRouter()
const { t, locale } = useI18n()

const swiperRef = ref(null)

function onSwiper(swiper) {
  swiperRef.value = swiper
}

function slidePrev() {
  swiperRef.value?.slidePrev()
}

function slideNext() {
  swiperRef.value?.slideNext()
}

function navigateToCase(slug) {
  router.push(`/cases/${slug}`)
}

const cases = CASES
</script>

<template>
  <section id="cases" class="cases-section">
    <div class="container">
      <h2 class="title-xl text-c">{{ t('casesPage.title') }}</h2>
    </div>
    <div class="cases-slider-wrapper">
<!--      effect="coverflow"-->

      <Swiper
        :modules="[EffectCoverflow]"
            effect="coverflow"
        :coverflow-effect="{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }"
        :breakpoints="{
          768: {
            slidesPerView:3
          }
        }"
        :centered-slides="true"
        :slides-per-view="1"
        :space-between="30"
        :speed="600"
        :loop="true"
        class="cases-swiper"
        @swiper="onSwiper"
      >
        <SwiperSlide
          v-for="item in cases"
          :key="item.id"
          class="case-slide"
          @click="navigateToCase(item.slug)"
        >
          <NuxtImg
            provider="none"
            :src="item.image.src"
            :width="item.image.width"
            :height="item.image.height"
            :alt="item.ru.title"
            class="case-img"
            loading="lazy"
          />
          <div class="case-overlay">
            <span class="case-title">{{ item[locale]?.title || item.ru.title }}</span>
          </div>
        </SwiperSlide>
      </Swiper>
      <div class="cases-buttons">
        <div class="cases-nav">
          <button class="cases-nav-btn" @click="slidePrev">
            <span class="material-symbols-rounded">arrow_back</span>
          </button>
          <button class="cases-nav-btn" @click="slideNext">
            <span class="material-symbols-rounded">arrow_forward</span>
          </button>
        </div>
        <Button
            :buttonText="t('casePage.back')"
            buttonType="white"
            size="l"
            @click="navigateTo('/cases')"
        >
          <template #rightIcon>
            <Icon name="arrow_forward"/>
          </template>
        </Button>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.cases-section {
  padding: size(120px) 0 size(144px);
  background: $black2 url("../../../assets/images/welcomePage/cases-bg.webp") top center / cover no-repeat;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: size(64px);
  border-bottom: 1px solid $lightGrey;
}
.cases-section-bg {

}
.cases-slider-wrapper {
  display: flex;
  flex-direction: column;
  gap: size(48px);
}
.cases-swiper {
  width: 100%;
  overflow: visible;
}
.case-slide {
  height: size(344px);
  border: 1px solid #fff;
  border-radius: size(38px);
  overflow: hidden;
  flex-shrink: 0;
  transition: opacity .8s;
  cursor: pointer;
  position: relative;
}
.case-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.case-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%);
  display: flex;
  align-items: flex-end;
  padding: size(28px) size(32px);
  transition: opacity 0.3s ease;
}
.case-title {
  font-size: size(24px);
  font-weight: 600;
  color: #fff;
  letter-spacing: -0.4px;
}
.cases-buttons {
  display: flex;
  justify-content: center;
  gap: size(24px);
}
.cases-nav {
  display: flex;
  justify-content: center;
  gap: size(4px);
}
.cases-nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: size(80px);
  height: size(64px);
  border-radius: size(38px);
  border: 1px solid #fff;
  background: transparent;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.8);
  }
  .material-symbols-rounded {
    font-size: size(48px);
    line-height: 1;
  }
}

@media (max-width: 768px) {
  .cases-section {
    padding: size(60px) size(20px) size(70px);
    gap: size(32px);
  }
  .cases-slider-wrapper {
    gap: size(24px);
  }
  .case-slide {
    height: size(240px);
    border-radius: size(24px);
  }
  .case-overlay {
    opacity: 1;
    padding: size(20px) size(20px);
  }
  .case-title {
    font-size: size(18px);
  }
  .cases-nav {
    gap: size(8px);
  }
  .cases-nav-btn {
    width: size(72px);
    height: size(56px);
    border-radius: size(38px);
    .material-symbols-rounded {
      font-size: size(36px);
    }
  }
}
</style>
