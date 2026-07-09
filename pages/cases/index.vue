<script setup>
import { CASES } from '~/constants/cases'

const { t, locale } = useI18n()
const router = useRouter()

usePageSeo({
  title: computed(() => `${t('casesPage.title')} — Eden`),
  description: computed(() => t('casesPage.subtitle')),
  path: '/cases',
})

function navigateToCase(slug) {
  router.push(`/cases/${slug}`)
}
</script>

<template>
  <div class="cases-page">

    <section class="cases-hero">
      <div class="container">
        <h1 class="cases-hero__title">{{ t('casesPage.title') }}</h1>
        <p class="cases-hero__subtitle">{{ t('casesPage.subtitle') }}</p>
      </div>
    </section>

    <section class="cases-grid-section">
      <div class="container">
        <div class="cases-grid">
          <article
            v-for="item in CASES"
            :key="item.id"
            class="case-card"
            @click="navigateToCase(item.slug)"
          >
            <div class="case-card__image-wrap">
              <NuxtImg
                provider="none"
                :src="item.image.src"
                :width="item.image.width"
                :height="item.image.height"
                :alt="item[locale]?.title || item.ru.title"
                class="case-card__image"
                loading="lazy"
              />
            </div>
            <div class="case-card__plate">
              <h2 class="case-card__title">{{ item[locale]?.title || item.ru.title }}</h2>
              <p class="case-card__text">{{ item[locale]?.description || item.ru.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

  </div>
</template>

<style lang="scss" scoped>
.cases-page {
  background-color: $black2;
}

/* ── Hero block (light) ─────────────────────────────── */
.cases-hero {
  background-color: #fff;
  padding: size(180px) 0 size(200px);

  &__title {
    color: $black2;
    font-size: size(72px);
    font-weight: 500;
    letter-spacing: -2px;
    line-height: 1.1;
    margin-bottom: size(32px);
    max-width: size(820px);
  }

  &__subtitle {
    color: $grey2;
    font-size: size(32px);
    font-weight: 400;
    letter-spacing: -0.3px;
    max-width: size(900px);
  }
}

/* ── Grid block (dark) ──────────────────────────────── */
.cases-grid-section {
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

.cases-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: size(48px);
}

/* ── Card ───────────────────────────────────────────── */
.case-card {
  border-radius: size(48px);
  overflow: hidden;
  cursor: pointer;
  background-color: $black;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid $lightGrey2;

  &:hover {
    transform: translateY(size(-4px));
    box-shadow: 0 size(24px) size(48px) rgba(0, 0, 0, 0.4);

    .case-card__image {
      transform: scale(1.04);
    }
  }

  &__image-wrap {
    width: 100%;
    aspect-ratio: 16 / 8;
    overflow: hidden;
    flex-shrink: 0;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  &__plate {
    padding: size(20px) size(40px);
    background-color: $black;
    display: flex;
    flex-direction: column;
    gap: size(4px);
    flex-grow: 1;
  }

  &__title {
    font-size: size(16px);
    font-weight: 600;
    letter-spacing: -0.5px;
    color: #fff;
    line-height: 1.2;
  }

  &__text {
    font-size: size(16px);
    font-weight: 400;
    color: $lightGrey2;
    line-height: 1.5;
    letter-spacing: -0.2px;

    line-clamp: 2;
    -webkit-line-clamp: 2;
    overflow: hidden;
    display: -webkit-box;
    text-overflow: ellipsis;
    -moz-box-orient: vertical;
    -webkit-box-orient: vertical;
  }
}

/* ── Mobile ─────────────────────────────────────────── */
@media (max-width: 768px) {
  .cases-hero {
    padding: size(80px) 0 size(60px);

    &__title {
      font-size: size(42px);
      letter-spacing: -1px;
      margin-bottom: size(20px);
    }

    &__subtitle {
      font-size: size(18px);
    }
  }

  .cases-grid-section {
    padding: size(20px) 0 size(30px);
    margin-top: size(-32px);
    gap: size(24px);
    border-radius: size(32px) size(32px) 0 0;
  }

  .cases-grid {
    padding: 0 size(4px);
    grid-template-columns: 1fr;
    gap: size(24px);
  }

  .case-card {
    border-radius: size(12px);

    &__plate {
      padding: size(12px);
    }

    &__title {
      font-size: size(14px);
    }

    &__text {
      font-size: size(14px);
      line-clamp: 1;
      -webkit-line-clamp: 1;
    }
  }
}
</style>