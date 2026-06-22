<script setup>
const title = 'Мы предоставляем'

const items = [
  {
    title: 'Веб разработка',
    content: 'Создаем отказоустойчивые сайты и сложные веб-системы. Проектируем архитектуру, которая выдерживает высокие нагрузки и легко масштабируется под задачи вашего бизнеса.',
  },
  {
    title: 'Мобильная разработка',
    content: 'Разрабатываем нативные и кроссплатформенные приложения для iOS и Android. Фокусируемся на плавной работе, безопасности данных и интеграции с вашими внутренними сервисами.',
  },
  {
    title: 'UX/UI design',
    content: 'Проектируем интуитивно понятные интерфейсы на основе пользовательского опыта. Совмещаем эстетику бренда с продуманной логикой, чтобы повысить конверсию и лояльность клиентов.',
  },
  {
    title: 'Техническая поддержка',
    content: 'Обеспечиваем стабильную работу ваших продуктов 24/7. Занимаемся мониторингом, оперативно исправляем ошибки и внедряем обновления, чтобы система всегда была актуальной.',
  },
  {
    title: 'Сбор и анализ требований/написание ТЗ',
    content: 'Трансформируем ваши бизнес-идеи в детальную техническую документацию. Проводим аудит, фиксируем требования и описываем логику продукта, чтобы минимизировать риски при разработке.',
  },
]
</script>

<template>
  <section id="services" class="weProvide-section">
    <div class="weProvide-content">
      <div class="container">
        <div class="flex-col-xl">
          <h3 class="title-xl color-lightGrey2">{{ title }}</h3>
          <Accordions :items="items" />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.weProvide-section {
  background-color: $black2;
}
.weProvide-content {
  padding: size(70px) 0 size(40px);
  background-color: $lightGrey;
  border-radius: size(90px);
}
@media (max-width: 768px) {
  .weProvide-section {
    padding: 0;
  }
  .weProvide-content {
    padding: size(24px) 0 size(18px);
    border-radius: size(32px);
  }

}
</style>
