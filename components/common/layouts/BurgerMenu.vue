<template>
  <button class="burger-button" @click="isOpenMenu = true" />

  <n-drawer v-model:show="isOpenMenu" :placement="'right'" class="burger-menu">
    <div class="burger-menu-content container">
      <div class="burger-menu-header">
<!--        <n-radio-group v-model:value="activeLang" class="lang-radio-group">-->
<!--          <n-radio-button-->
<!--            v-for="lang in optionsLang"-->
<!--            :key="lang.key"-->
<!--            :value="lang.key"-->
<!--            :label="lang.label"-->
<!--          />-->
<!--        </n-radio-group>-->
        <button class="burger-button-close" @click="isOpenMenu = false" />
      </div>
      <div class="burger-menu-main">
        <AccountButton />
        <MenuLinks @menu-item-selected="isOpenMenu = false" />
      </div>
    </div>
  </n-drawer>
</template>

<script setup>
const isOpenMenu = ref(false);

// Язык
// const optionsLang = [
//   {
//     label: "RU",
//     key: "ru",
//   },
//   {
//     label: "KZ",
//     key: "kz",
//   },
//   {
//     label: "EN",
//     key: "en",
//   },
// ];
//
// const { locale, setLocale } = useI18n();
//
// const activeLang = ref(locale.value);
//
// watch(activeLang, (newLang) => {
//   setLocale(newLang);
// });
//
// watch(locale, (newLocale) => {
//   activeLang.value = newLocale;
// });
</script>

<style lang="scss">
.burger-button {
  display: block;
  width: size(40px);
  height: size(40px);
  background: url("../../../assets/icons/menu.svg") center / contain no-repeat;
}
.burger-button-close {
  display: block;
  width: size(40px);
  height: size(40px);
  background: url("../../../assets/icons/burger-close.svg") center / contain no-repeat;
}
.burger-menu {
  width: 100vw !important;
  background-color: #fff;
}
.burger-menu-header {
  padding: size(16px) 0 size(19px);
  display: flex;
  justify-content: flex-end;
  column-gap: size(16px);
  border-bottom: 1px solid #3a3a3c;
}
.burger-menu-main {
  padding-top: size(34px);
  display: flex;
  flex-direction: column;
  row-gap: size(40px);
}
.lang-radio-group {
  &.n-radio-group {
    &.n-radio-group--button-group {
      height: auto;
      line-height: 100%;
      display: flex;
      .n-radio-button {
        display: flex;
        align-items: center;
        height: 100%;
        line-height: 100%;
        color: #c2876a;
        font-size: size(16px);
        font-style: normal;
        font-weight: 600;
        &.n-radio-button--checked {
          background: #c2876a;
          color: #fff;
        }
        &:not(.n-radio-button--disabled):hover:not(.n-radio-button--checked) {
          color: #fff;
          background: #c2876a;
        }
      }
      .n-radio-group__splitor {
        height: 100%;
        background-color: #c2876a;
        width: 0px;
      }
    }
    .n-radio-button {
      padding-left: size(18px);
      padding-right: size(18px);
      background: #ffffff;
      color: #c2876a;
      border: 1px solid #c2876a;
      &:first-child {
        border-top-left-radius: size(12px);
        border-bottom-left-radius: size(12px);
      }
      &:last-child {
        border-top-right-radius: size(12px);
        border-bottom-right-radius: size(12px);
      }
      &:not(.n-radio-button--disabled) {
        &.n-radio-button--focus:not(:active) {
          .n-radio-button__state-border {
            box-shadow: none;
          }
        }
      }
    }
  }
}
</style>
