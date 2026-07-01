<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-content">
          <FooterBlock title="Eden">
            <p class="text-s color-lightGrey2 a-pre-line">{{ t('footer.description') }}</p>
          </FooterBlock>
          <FooterBlock :title="t('nav.services')">
            <div class="footer-grid">
              <p v-for="item in services" :key="item" class="text-s color-lightGrey2 white-space-nowrap">{{item}}</p>
            </div>
          </FooterBlock>
          <FooterBlock :title="t('nav.contacts')">
            <div class="flex-col-ms">
              <div class="flex-row-ms text-s color-lightGrey2 flex-align-center">
                <Icon name="phone" class="mob-s"/>
                <a
                    :href="`tel:${PHONE}`"
                    class="footer-link"
                >{{ PHONE }}</a>
              </div>
              <div class="flex-row-ms text-s color-lightGrey2 flex-align-center">
                <Icon name="mail" class="mob-s"/>
                <a
                    :href="`mailto:${MAIL}`"
                    class="footer-link"
                >{{ MAIL }}</a>
              </div>
            </div>
          </FooterBlock>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-content">
          <p class="text-xs color-lightGrey2">{{ t('footer.copyright') }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { PHONE, MAIL } from '~/constants/contacts'
import { FOOTER_SERVICES } from '~/constants/services'

const { t, locale } = useI18n()

const services = computed(() => FOOTER_SERVICES[locale.value] || FOOTER_SERVICES.ru)
</script>

<style lang="scss" scoped>
.footer {
  padding-top: size(64px);
}
.footer-content {
  display: flex;
  justify-content: space-between;
  column-gap: size(42px);
}
.footer-grid {
  display: grid;
  grid-template-columns: repeat(3, auto);
  grid-template-rows: repeat(2, auto);
  grid-column-gap: size(24px);
  grid-row-gap: size(8px);
}
.footer-top {
  padding-bottom: size(48px);
}
.footer-bottom {
  padding: size(40px) 0 size(48px);
  border-top: 1px solid #1D293D;
}

@media (max-width: 768px) {
  .footer {
    padding-top: size(48px);
  }
  .footer-content {
    flex-direction: column;
    gap: size(32px);
  }
  .footer-grid {
    grid-template-columns: repeat(1, auto);
    grid-template-rows: auto;
  }
  .footer-top {
    padding-bottom: size(48px);
  }
  .footer-bottom {
    padding: size(32px) 0 size(48px);
  }
}
</style>
