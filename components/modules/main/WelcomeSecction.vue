<script setup>
import svgPaths from '~/assets/svg-9f0yyqdc3i'
import { useWhatsapp } from '~/composables/useWhatsapp'

const { t } = useI18n()
const { openWhatsapp } = useWhatsapp()

function scrollToServices() {
  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
}

const sectionRef = ref(null)
const barsScale = ref(1)
const barsTranslateX = ref(0)
const barsTranslateY = ref(0)

// rightBars: native x spans 682–1440 (758px), all bottom edges at y=846
const BARS_NATIVE_X_START = 682
const BARS_NATIVE_WIDTH   = 758  // 1440 - 682
const BARS_NATIVE_BOTTOM  = 846  // top + height for every rightBar

const updateBarsScale = () => {
  const w = window.innerWidth
  if (w <= 768) {
    const scale = w / BARS_NATIVE_WIDTH
    barsScale.value     = scale
    barsTranslateX.value = -(BARS_NATIVE_X_START * scale)
    barsTranslateY.value = (sectionRef.value?.offsetHeight ?? 0) - BARS_NATIVE_BOTTOM * scale
  } else {
    barsScale.value     = w / 1440
    barsTranslateX.value = 0
    barsTranslateY.value = 0
  }
}

onMounted(() => {
  nextTick(updateBarsScale)
  window.addEventListener('resize', updateBarsScale, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('resize', updateBarsScale)
})

const rightBars = [
  { left: 682, top: 654, height: 192, width: 69 },
  { left: 751, top: 610, height: 236, width: 69 },
  { left: 820, top: 566, height: 280, width: 69 },
  { left: 888, top: 522, height: 324, width: 69 },
  { left: 957, top: 478, height: 368, width: 69 },
  { left: 1026, top: 434, height: 412, width: 69 },
  { left: 1095, top: 390, height: 456, width: 69 },
  { left: 1164, top: 346, height: 500, width: 69 },
  { left: 1233, top: 302, height: 544, width: 69 },
  { left: 1302, top: 258, height: 588, width: 69 },
  { left: 1371, top: 214, height: 632, width: 69 },
]

const leftBars = [
  { left: 613, top: 610, height: 236, width: 69 },
  { left: 545, top: 566, height: 280, width: 69 },
  { left: 476, top: 522, height: 324, width: 69 },
  { left: 407, top: 478, height: 368, width: 69 },
  { left: 338, top: 434, height: 412, width: 69 },
  { left: 269, top: 390, height: 456, width: 69 },
  { left: 200, top: 346, height: 500, width: 69 },
  { left: 131, top: 302, height: 544, width: 69 },
  { left: 62,  top: 258, height: 588, width: 69 },
  { left: 0,   top: 214, height: 632, width: 62 },
]
</script>

<template>
  <section ref="sectionRef" class="welcome-section">

    <!-- Ellipse 10: большой оранжевый блоб (верх) -->
    <div class="blob-wrap blob-wrap--1">
      <div class="blob-inner blob-inner--1">
        <svg
          class="blob-svg blob-svg--1"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 2225.42 1142.73"
        >
          <g filter="url(#filter_b1)">
            <mask fill="white" id="mask_b1">
              <path :d="svgPaths.p1fecc200" />
            </mask>
            <path class="blob-path blob-path--1" :d="svgPaths.p1fecc200" fill="url(#grad_b1)" />
            <path :d="svgPaths.p3f3f5400" fill="black" mask="url(#mask_b1)" />
          </g>
          <defs>
            <filter
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
              height="1142.73" id="filter_b1" width="2225.42" x="0" y="-6.05563e-06"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1" stdDeviation="69.5" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="grad_b1" x1="486.743" x2="1130.47" y1="-319.419" y2="729.401">
              <stop />
              <stop offset="1" stop-color="#F54900" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>

    <!-- Стеклянные столбцы -->
    <div class="bars" :style="{ '--bars-scale': barsScale, '--bars-tx': `${barsTranslateX}px`, '--bars-ty': `${barsTranslateY}px` }">
      <div
        v-for="(bar, i) in rightBars"
        :key="`right-${i}`"
        class="bar bar--right"
        :style="{
          left:   `${bar.left}px`,
          top:    `${bar.top}px`,
          height: `${bar.height}px`,
          width:  `${bar.width}px`,
          '--stagger':     `${i * 0.05}s`,
          '--opacity-dur': `${3 + i * 0.2}s`,
          '--y-dur':       `${2.5 + i * 0.3}s`,
          '--scale-dur':   `${2 + i * 0.2}s`,
        }"
      />
      <div
        v-for="(bar, i) in leftBars"
        :key="`left-${i}`"
        class="bar bar--left"
        :style="{
          left:   `${bar.left}px`,
          top:    `${bar.top}px`,
          height: `${bar.height}px`,
          width:  `${bar.width}px`,
          '--stagger':     `${i * 0.05}s`,
          '--opacity-dur': `${2.8 + i * 0.25}s`,
          '--y-dur':       `${2.2 + i * 0.25}s`,
          '--inner-dur':   `${2.3 + i * 0.2}s`,
        }"
      >
        <div class="bar__inner" :style="{ height: `${bar.height}px`, width: `${bar.width}px` }" />
      </div>
    </div>

    <!-- Контент -->
    <div class="container">
      <div class="welcome-content">
        <div class="flex-col-mmxl">
          <h1 class="title-xl">{{ t('welcomeSection.title') }}</h1>

          <div class="flex-row-m mob-column">
            <p class="text-xxl flex-grow a-pre-line">{{ t('welcomeSection.subtitle') }}</p>
            <div class="flex-row-ms flex-shrink flex-align-end mob-column">
              <Button
                :buttonText="t('welcomeSection.btnDiscuss')"
                buttonType="white"
                size="l"
                @click="openWhatsapp"
              >
                <template #rightIcon>
                  <Icon name="arrow_forward"/>
                </template>
              </Button>
              <Button
                :buttonText="t('welcomeSection.btnServices')"
                buttonType="outline"
                size="l"
                @click="scrollToServices"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<style lang="scss" scoped>
/* ─── Корневой контейнер ─────────────────────────────────────── */
.welcome-section {
  position: relative;
  width: 100%;
  height: size(832px);
  overflow: hidden;
  background: #0a0a0a;
  contain: layout;

  .container {
    position: relative;
    z-index: 10;
    height: 100%;
  }
  .welcome-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
  }
  .title-xl {
    max-width: 80%;
  }
}
.welcome-flex {
  width: 100%;
  max-width: 85%;
}

/* ─── Обёртки блобов ─────────────────────────────────────────── */
.blob-wrap {
  position: absolute;
  pointer-events: none;
}

/* Ellipse 10 */
.blob-wrap--1 {
  height: 864.73px;
  left: -41px;
  top: 436.27px;
  width: 1947.416px;
}
.blob-inner--1 {
  position: absolute;
  inset: -16.07% -7.14%;
}

/* Ellipse 12 */
.blob-wrap--2 {
  height: 395px;
  left: -105px;
  top: 544px;
  width: 1790px;
}
.blob-inner--2 {
  position: absolute;
  inset: -35.19% -7.77%;
}

/* Ellipse 11 */
.blob-wrap--3 {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 604.165px;
  left: -395.12px;
  top: 165.24px;
  width: 1259.845px;
}
.blob-rotator {
  flex-shrink: 0;
  will-change: rotate;
  animation: blob3Rotate 30s ease-in-out infinite;
}
.blob-size-3 {
  position: relative;
  width: 1209.072px;
  height: 387.53px;
  flex-shrink: 0;
}
.blob-inner--3 {
  position: absolute;
  inset: -51.61% -16.54%;
}

/* SVG блобов заполняют свою обёртку */
.blob-svg {
  display: block;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

/* ─── Анимации блобов ────────────────────────────────────────── */
.blob-svg--1 {
  will-change: transform;
  animation: blob1Move 25s ease-in-out infinite;
}
.blob-path--1 {
  fill-opacity: 0.7;
  animation: blob1Opacity 8s ease-in-out infinite;
}

@keyframes blob1Move {
  0%, 100% { scale: 1;    rotate: 0deg;  translate: 0 0;         }
  25%       { scale: 1.15; rotate: 3deg;  translate: 30px -20px;  }
  50%       { scale: 1.05; rotate: -2deg; translate: -20px 10px;  }
  75%       { scale: 1.1;  rotate: 5deg;  translate: 15px -15px;  }
}
@keyframes blob1Opacity {
  0%, 100% { fill-opacity: 0.7; }
  25%       { fill-opacity: 0.9; }
  50%       { fill-opacity: 0.6; }
  75%       { fill-opacity: 0.8; }
}

.blob-svg--2 {
  will-change: transform;
  animation: blob2Move 18s ease-in-out infinite;
}
.blob-path--2 {
  fill-opacity: 0.7;
  animation: blob2Opacity 10s ease-in-out infinite;
}

@keyframes blob2Move {
  0%, 100% { scale: 1;    translate: 0 0;          }
  25%       { scale: 1.12; translate: -30px 15px;   }
  50%       { scale: 1.06; translate: 20px -10px;   }
  75%       { scale: 1.08; translate: -10px 20px;   }
}
@keyframes blob2Opacity {
  0%, 100% { fill-opacity: 0.7;  }
  25%       { fill-opacity: 0.5;  }
  50%       { fill-opacity: 0.85; }
  75%       { fill-opacity: 0.65; }
}

@keyframes blob3Rotate {
  0%, 100% { rotate: 10.64deg; }
  25%       { rotate: 18deg;   }
  50%       { rotate: 5deg;    }
  75%       { rotate: 15deg;   }
}

.blob-svg--3 {
  will-change: transform;
  animation: blob3Move 28s ease-in-out infinite;
}
.blob-path--3 {
  fill-opacity: 0.5;
  animation: blob3Opacity 12s ease-in-out infinite;
}

@keyframes blob3Move {
  0%, 100% { scale: 1;    translate: 0 0;          }
  25%       { scale: 1.2;  translate: 40px -25px;   }
  50%       { scale: 1.1;  translate: -30px 15px;   }
  75%       { scale: 1.15; translate: 20px -10px;   }
}
@keyframes blob3Opacity {
  0%, 100% { fill-opacity: 0.5; }
  25%       { fill-opacity: 0.7; }
  50%       { fill-opacity: 0.4; }
  75%       { fill-opacity: 0.6; }
}

/* ─── Стеклянные столбцы ─────────────────────────────────────── */
.bars {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transform-origin: left top;
  --bars-scale: 1;
  --bars-tx: 0px;
  --bars-ty: 0px;
  translate: var(--bars-tx) var(--bars-ty);
  scale: var(--bars-scale);
}

.bar {
  position: absolute;
  --stagger: 0s;
  --opacity-dur: 3s;
  --y-dur: 2.5s;
  --scale-dur: 2s;
  --inner-dur: 2.3s;
}

.bar--right,
.bar__inner {
  backdrop-filter: blur(90px);
  background: linear-gradient(
    to right,
    rgba(255, 255, 255, 0.01),
    rgba(40, 40, 40, 0.09) 67%,
    rgba(255, 255, 255, 0.01)
  );
}

.bar--right {
  will-change: transform, opacity;
  animation:
    barRightOpacity  var(--opacity-dur)  ease-in-out  calc(var(--stagger) + 0.6s)  infinite,
    barY             var(--y-dur)        ease-in-out  calc(var(--stagger) + 0.6s)  infinite,
    barScaleY        var(--scale-dur)    ease-in-out  calc(var(--stagger) + 0.6s)  infinite,
    barEntrance      0.6s                ease-out     var(--stagger)                both;
}

.bar--left {
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  backdrop-filter: none;
  will-change: transform, opacity;
  animation:
    barLeftOpacity  var(--opacity-dur)  ease-in-out  calc(var(--stagger) + 0.6s)  infinite,
    barYLeft        var(--y-dur)        ease-in-out  calc(var(--stagger) + 0.6s)  infinite,
    barEntrance     0.6s                ease-out     var(--stagger)                both;
}

.bar__inner {
  flex-shrink: 0;
  will-change: transform;
  scale: 1 -1;
  rotate: 180deg;
  animation: barInnerScale var(--inner-dur, 2.3s) ease-in-out infinite;
}

@keyframes barEntrance {
  from { opacity: 0; translate: 0 20px; }
  to   { opacity: 1; translate: 0 0;    }
}
@keyframes barRightOpacity {
  0%, 100% { opacity: 1;   }
  25%       { opacity: 0.7; }
  50%       { opacity: 0.9; }
  75%       { opacity: 0.8; }
}
@keyframes barY {
  0%, 100% { translate: 0 0;    }
  25%       { translate: 0 -8px; }
  50%       { translate: 0  4px; }
  75%       { translate: 0 -6px; }
}
@keyframes barScaleY {
  0%, 100% { scale: 1 1;    }
  25%       { scale: 1 1.05; }
  50%       { scale: 1 0.98; }
  75%       { scale: 1 1.02; }
}
@keyframes barLeftOpacity {
  0%, 100% { opacity: 1;    }
  25%       { opacity: 0.8;  }
  50%       { opacity: 0.95; }
  75%       { opacity: 0.75; }
}
@keyframes barYLeft {
  0%, 100% { translate: 0 0;    }
  25%       { translate: 0 -6px; }
  50%       { translate: 0  3px; }
  75%       { translate: 0 -8px; }
}
@keyframes barInnerScale {
  0%, 100% { scale: 1 -1;    }
  25%       { scale: 1 -1.03; }
  50%       { scale: 1 -0.99; }
  75%       { scale: 1 -1.02; }
}

/* ─── Адаптив ────────────────────────────────────────────────── */
@media (max-width: 768px) {
  .welcome-section {
    padding-top: size(104px);
    padding-bottom: size(58px);
    height: unset !important;

    .title-xl {
      max-width: 100%;
    }
    .flex-row-ms {
      gap: size(12px);
      align-items: flex-start;
    }
  }
  .welcome-flex {
    max-width: 100%;
  }

  .bar--left {
    display: none;
  }

  .blob-wrap--1 {
    width: 280vw;
    left: -90vw;
    top: 40%;
    height: 120vw;
    background: linear-gradient(344deg,#F54900 28%, rgba(0, 0, 0, 1) 78%);
    filter: blur(70px);
  }
  .blob-inner--1 {
    display: none;
  }
}

/* ─── Анимации входа контента ────────────────────────────────── */
@keyframes contentSlideUp {
  from { opacity: 0; translate: 0 24px; }
  to   { opacity: 1; translate: 0 0; }
}

.welcome-content .title-xl {
  will-change: opacity, transform;
  animation: contentSlideUp 1.4s ease 0.5s both;
}
.welcome-content .text-xxl {
  will-change: opacity, transform;
  animation: contentSlideUp 1.4s ease 0.72s both;
}
.welcome-content .flex-row-ms {
  will-change: opacity, transform;
  animation: contentSlideUp 1.4s ease 0.9s both;
}

/* ─── Сниженное движение (a11y) ──────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .blob-svg--1,
  .blob-svg--2,
  .blob-svg--3,
  .blob-path--1,
  .blob-path--2,
  .blob-path--3,
  .blob-rotator,
  .bar--right,
  .bar--left,
  .bar__inner,
  .welcome-content .title-xl,
  .welcome-content .text-xxl,
  .welcome-content .flex-row-ms {
    animation: none;
    transition: none;
    opacity: 1;
  }
}
</style>
