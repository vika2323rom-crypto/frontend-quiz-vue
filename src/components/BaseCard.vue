<!-- Общая карточка экрана: заголовок — именованный слот title, содержимое — слот по умолчанию -->
<template>
    <section class="screen-card">
        <h2 v-if="$slots.title"><slot name="title" /></h2>
        <slot />
    </section>
</template>
