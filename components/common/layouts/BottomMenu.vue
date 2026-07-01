<template>
  <nav class="bottom-menu">
    <div class="bottom-menu__links">
      <a class="bottom-menu__link" href="#services" @click.prevent="scrollTo('#services')">{{ t('nav.services') }}</a>
      <a class="bottom-menu__link" href="#cases" @click.prevent="scrollTo('#cases')">{{ t('casesPage.title') }}</a>
    </div>
    <span class="bottom-menu__divider" />
    <button class="bottom-menu__btn" @click="openWhatsapp">{{ t('welcomeSection.btnDiscuss') }}</button>
  </nav>
</template>

<script setup>
import { useWhatsapp } from '~/composables/useWhatsapp'

const { t } = useI18n()
const { openWhatsapp } = useWhatsapp()

function scrollTo(hash) {
  const el = document.querySelector(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style lang="scss" scoped>
@keyframes levitate {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50%       { transform: translateX(-50%) translateY(-6px); }
}

@keyframes bottomEntrance {
  from { opacity: 0; transform: translateX(-50%) translateY(48px); }
  to   { opacity: 1; transform: translateX(-50%) translateY(0); }
}

.bottom-menu {
  position: fixed;
  bottom: size(32px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  display: flex;
  align-items: center;
  gap: size(16px);
  padding: size(10px) size(10px) size(10px) size(28px);
  background: #fff;
  border-radius: size(999px);
  box-shadow: 0 size(8px) size(32px) rgba(0, 0, 0, 0.14);
  white-space: nowrap;
  animation:
    bottomEntrance 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.1s both,
    levitate 3.5s ease-in-out 1.9s infinite;
}

.bottom-menu__links {
  display: flex;
  align-items: center;
  gap: size(20px);
}

.bottom-menu__link {
  font-size: size(16px);
  font-weight: 500;
  color: $black;
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.5;
  }
}

.bottom-menu__divider {
  display: block;
  width: 1px;
  height: size(20px);
  background: $lightGrey;
  flex-shrink: 0;
}

.bottom-menu__btn {
  padding: size(12px) size(24px);
  background: $orange;
  color: #fff;
  border: none;
  border-radius: size(999px);
  font-size: size(16px);
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.2s;
  line-height: 1;

  &:hover {
    opacity: 0.88;
    transform: scale(1.04);
  }
}

@media (max-width: 768px) {
  .bottom-menu {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bottom-menu {
    animation: levitate 3.5s ease-in-out infinite;
    opacity: 1;
  }
}
</style>
