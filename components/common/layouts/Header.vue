<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="header-left">
          <a href="/" class="header-logo" :class="{ 'header-logo--dark': isCasesPage }" />
        </div>
        <div class="header-right">
          <!-- Desktop -->
          <div class="lang-switcher">
            <button
              v-for="locale in locales"
              :key="locale.code"
              class="lang-btn"
              :class="[{ 'lang-btn--active': locale.code === currentLocale }, { 'lang-btn--dark': isCasesPage }]"
              @click="setLocale(locale.code)"
            >
              {{ locale.name }}
            </button>
          </div>

          <!-- Mobile dropdown -->
          <div ref="dropdownRef" class="lang-dropdown">
            <button
              class="lang-dropdown__trigger lang-btn"
              :class="[{ 'lang-btn--dark': isCasesPage }, { 'is-open': isOpen }]"
              @click="isOpen = !isOpen"
            >
              {{ currentLocaleName }}
              <Icon name="expand_more" class="lang-dropdown__chevron" />
            </button>
            <div class="lang-dropdown__menu" :class="{ 'is-open': isOpen, 'lang-dropdown__menu--dark': isCasesPage }">
              <button
                v-for="locale in locales"
                :key="locale.code"
                class="lang-dropdown__option"
                :class="{ 'is-active': locale.code === currentLocale }"
                @click="selectLocale(locale.code)"
              >
                {{ locale.name }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
const { locale: currentLocale, locales, setLocale } = useI18n()
const route = useRoute()
const isCasesPage = computed(() => route.path.startsWith('/cases'))

const isOpen = ref(false)
const dropdownRef = ref(null)

const currentLocaleName = computed(
  () => locales.value.find(l => l.code === currentLocale.value)?.name ?? currentLocale.value
)

function selectLocale(code) {
  setLocale(code)
  isOpen.value = false
}

function onOutsideClick(e) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onOutsideClick))
onUnmounted(() => document.removeEventListener('click', onOutsideClick))
</script>

<style lang="scss" scoped>
.header {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1;
  will-change: opacity, transform;
  animation: headerEntrance 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  .container {
    height: 100%;
  }
}

@keyframes headerEntrance {
  from { opacity: 0; translate: 0 -16px; }
  to   { opacity: 1; translate: 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .header {
    animation: none;
  }
}
.header-content {
  padding: size(52px) 0 size(24px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  column-gap: size(10px);
  height: 100%;
}
.header-logo {
  display: block;
  width: size(150px);
  height: size(36px);
  background: url("../../../assets/icons/logo.svg") center / contain no-repeat;

  &--dark {
    background-image: url("../../../assets/icons/logo-dark.svg");
  }
}
.header-center {
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.header-right {
  display: flex;
  align-items: center;
  column-gap: size(24px);
}
.header-left {
  display: flex;
  align-items: center;
  column-gap: size(36px);
}

.header-mobile {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-notification {
  width: size(40px);
  height: size(40px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &__icon-wrapper {
    width: size(24px);
    height: size(24px);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__icon {
    color: #8b8b8b;
  }
}


.lang-switcher {
  display: flex;
  align-items: center;
  gap: size(8px);
}

.lang-dropdown {
  display: none;
  position: relative;

  &__trigger {
    display: flex;
    align-items: center;
    gap: size(6px);
    opacity: 1;
  }

  &__chevron {
    font-size: size(18px);
    line-height: 1;
    transition: transform 0.2s ease;
    flex-shrink: 0;
  }

  &__trigger.is-open &__chevron {
    transform: rotate(180deg);
  }

  &__menu {
    position: absolute;
    top: calc(100% + size(8px));
    right: 0;
    background: rgba(20, 20, 20, 0.92);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: size(12px);
    padding: size(6px);
    display: flex;
    flex-direction: column;
    gap: size(2px);
    min-width: size(60px);
    opacity: 0;
    transform: translateY(-6px);
    pointer-events: none;
    transition: opacity 0.2s ease, transform 0.2s ease;

    &.is-open {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }

    &--dark {
      background: rgba(240, 240, 240, 0.95);
      border-color: rgba(0, 0, 0, 0.1);
    }
  }

  &__option {
    width: 100%;
    padding: size(8px) size(12px);
    background: none;
    border: none;
    border-radius: size(8px);
    color: rgba(255, 255, 255, 0.6);
    font-size: size(14px);
    font-weight: 500;
    cursor: pointer;
    text-align: left;
    transition: background 0.15s ease, color 0.15s ease;
    white-space: nowrap;

    &:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
    }

    &.is-active {
      color: #f54900;
    }

    .lang-dropdown__menu--dark & {
      color: rgba(0, 0, 0, 0.5);

      &:hover {
        background: rgba(0, 0, 0, 0.06);
        color: rgba(0, 0, 0, 0.85);
      }

      &.is-active {
        color: #f54900;
      }
    }
  }
}

.lang-btn {
  padding: size(2px) size(12px);
  border-radius: size(100px);
  border: 1px solid #fff;
  background: transparent;
  color: #fff;
  font-size: size(14px);
  font-weight: 500;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s;
  line-height: 1.4;
  white-space: nowrap;

  &--active {
    opacity: 1;
  }

  &:hover:not(&--active) {
    opacity: 0.8;
  }

  &--dark {
    border-color: $black2;
    color: $black2;
  }
}

.logout-btn {
  color: #e16962;
  font-size: 17px;
  font-weight: 500;
  cursor: pointer;
}
@media (max-width: 768px) {
  .header-center {
    display: none;
  }
  .lang-switcher {
    display: none;
  }
  .lang-dropdown {
    display: block;
  }
  .lang-btn {
    opacity: 1;
  }
  .header-left {
    column-gap: size(32px);
  }
  .header {
    height: size(72px);
    box-shadow: none;
  }
  .header-content {
    padding: size(16px) 0;
  }
  .header-logo {
    width: size(62px);
    height: size(64px);
  }
  .header-3d-tour {
    width: size(60px);
    height: size(35px);
  }

  .header-notification {
    width: size(32px);
    height: size(32px);

    &__icon-wrapper {
      width: size(20px);
      height: size(20px);
    }
  }
}
</style>
