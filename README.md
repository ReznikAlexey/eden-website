# Eden Website

Сайт на [Nuxt 3](https://nuxt.com).

## Требования

- Node.js >= 20.12 (см. `scripts/patch-node-compat.cjs` — на более старых версиях `postinstall` накатывает совместимость, но рекомендуется актуальный Node)
- npm

## Установка

```bash
npm install
```

## Разработка

Запуск дев-сервера на `http://localhost:3000`:

```bash
npm run dev
```

## Продакшен-сборка

```bash
npm run build
npm run preview   # локальный просмотр собранного приложения
```

## Статическая генерация

```bash
npm run generate
```

## Структура

- `components/modules/` — секции страниц (главная, кейсы)
- `components/common/` — общие UI-компоненты (кнопки, иконки, header/footer)
- `constants/cases.js` — данные кейсов (картинки, переводы ru/kz/en)
- `i18n/locales/` — переводы (ru, kz, en)
- `assets/styles/` — глобальные стили (SCSS)