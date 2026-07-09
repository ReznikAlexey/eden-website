<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Thumbs } from 'swiper/modules'

const props = defineProps({
  caseData: { type: Object, required: true },
})

function chunk(arr, size) {
  if (!size || size <= 1) return arr.map(item => [item])
  const out = []
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size))
  }
  return out
}

const groupedImages = computed(() => chunk(props.caseData.images, props.caseData.imagesPerSlide))

const thumbsSwiper = ref(null)
const mainSwiper = ref(null)

const setThumbsSwiper = (s) => { thumbsSwiper.value = s }
const setMainSwiper = (s) => { mainSwiper.value = s }

const prev = () => mainSwiper.value?.slidePrev()
const next = () => mainSwiper.value?.slideNext()

const isMobile = ref(false)
const thumbDirection = computed(() => isMobile.value ? 'horizontal' : 'vertical')

let mq
onMounted(() => {
  mq = window.matchMedia('(max-width: 768px)')
  isMobile.value = mq.matches
  mq.addEventListener('change', (e) => { isMobile.value = e.matches })
})
onBeforeUnmount(() => {
  mq?.removeEventListener('change', () => {})
})
</script>

<template>
  <section class="case-gallery">
    <div class="container">
      <ClientOnly>
        <div class="case-gallery-inner">
          <div class="case-gallery-main">
            <Swiper
              :modules="[Thumbs]"
              :thumbs="{ swiper: thumbsSwiper }"
              @swiper="setMainSwiper"
              class="main-swiper"
            >
              <SwiperSlide v-for="(group, i) in groupedImages" :key="i">
                <div class="main-img-group" :class="{ 'main-img-group-single': group.length === 1 }">
                  <NuxtImg
                    v-for="(image, j) in group"
                    :key="j"
                    provider="none"
                    :src="image.src"
                    :width="image.width"
                    :height="image.height"
                    :alt="`Slide ${i + 1}`"
                    class="main-img"
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>

          <div class="case-gallery-aside">
            <Swiper
              :direction="thumbDirection"
              slides-per-view="auto"
              :space-between="8"
              :watch-slides-progress="true"
              :slide-to-clicked-slide="true"
              @swiper="setThumbsSwiper"
              class="thumbs-swiper"
              :breakpoints="{
                768: {
                  spaceBetween: 16,
                }
              }"
            >
              <SwiperSlide
                v-for="(group, i) in groupedImages"
                :key="i"
                class="thumb-slide"
                :class="{ 'thumb-slide-group': group.length > 1 }"
              >
                <NuxtImg
                  v-for="(image, j) in group"
                  :key="j"
                  provider="none"
                  :src="image.src"
                  :width="image.width"
                  :height="image.height"
                  :alt="`Thumb ${i + 1}`"
                  class="thumb-img"
                  loading="lazy"
                />
              </SwiperSlide>
            </Swiper>

            <div class="case-gallery-nav">
              <button class="nav-btn" @click="prev" aria-label="Previous slide">
                <Icon name="chevron_backward" />
              </button>
              <button class="nav-btn" @click="next" aria-label="Next slide">
                <Icon name="chevron_forward" />
              </button>
            </div>
          </div>
        </div>
      </ClientOnly>
    </div>
  </section>
</template>

<style>
@import 'swiper/css';
</style>

<style lang="scss" scoped>
.case-gallery {
  margin-top: size(-80px);
  padding-top: size(80px);
  padding-bottom: size(80px);
  background: $lightGrey;
  border-radius: size(90px);
  position: relative;
  z-index: 2;
  overflow: hidden;
}

.case-gallery-inner {
  display: flex;
  gap: size(24px);
  align-items: stretch;
}

.case-gallery-main {
  flex: 1;
  min-width: 0;
  height: size(787px);
  .swiper-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    height: auto;
  }
}

.main-swiper {
  height: 100%;
  overflow: hidden;
}

.main-img-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: size(16px);
  height: 100%;
  width: 100%;
}

.main-img {
  height: fit-content;
  width: fit-content;
  max-height: 100%;
  max-width:  100%;
  overflow: hidden;
  object-fit: contain;
  display: block;
  border-radius: size(16px);
}

.main-img-group:not(.main-img-group-single) .main-img {
  max-width: calc(50% - size(8px));
}

//.main-img-group-single .main-img {
//  width: 100%;
//  height: 100%;
//  max-width: 100%;
//}

.case-gallery-aside {
  width: size(236px);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: size(16px);
  height: size(787px);
}

.thumbs-swiper {
  margin: 0;
  min-height: 0;
}

.thumb-slide {
  position: relative;
  height: size(168px) !important;
  cursor: pointer;
  border-radius: size(10px);
  overflow: hidden;
  &:last-child {
    margin-bottom: 0 !important;
  }
  &.thumb-slide-group {
    display: flex;
    gap: size(4px);
    .thumb-img {
      width: 50%;
    }
  }
  &:after {
    content: '';
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border-radius: 10px;
    background: linear-gradient(0deg, rgba(9, 3, 0, 0.40) 0%, rgba(9, 3, 0, 0.40) 100%) 0px -0.065px / 100% 126.867% no-repeat;
    pointer-events: none;
  }
  &.swiper-slide-thumb-active {
    border: 2px solid #FF6900;
  }
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: size(8px);
  transition: opacity 0.25s ease;
}

:deep(.swiper-slide-thumb-active) {
  &.thumb-slide {
    &:after {
      opacity: 0;
    }
  }
}

.case-gallery-nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: size(16px);
  flex-shrink: 0;
}

.nav-btn {
  width: size(32px);
  height: size(32px);
  background: transparent;
  color: #000;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 0.2s ease;
  span {
    font-size: size(32px);
    transform: rotate(90deg);
  }
  &:hover {
    opacity: .3;
  }
}

@media (max-width: 768px) {
  .main-swiper {
    height: 100%;
  }

  .case-gallery {
    margin-top: 0;
    padding-top: size(16px);
    padding-bottom: size(60px);
    border-radius: size(32px);
    overflow: hidden;
  }

  .case-gallery-inner {
    padding: 0 size(4px);
    flex-direction: column;
  }

  .case-gallery-main {
    height: size(260px);
  }

  .case-gallery-aside {
    width: 100%;
    height: auto;
    flex-direction: row;
    align-items: center;
  }

  .thumbs-swiper {
    min-width: 0;
    height: size(100px);
    overflow: unset;
  }

  .thumb-slide {
    width: size(126px) !important;
    height: 100% !important;
  }

  .case-gallery-nav {
    display: none;
  }
}
</style>