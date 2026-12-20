<script setup>
const links = [
    { to: '/quiz', label: '📝Вопрос' },
    { to: '/progress', label: '📊Прогресс' },
    { to: '/result', label: '🏆Результат' },
    { to: '/theme', label: '🎨Тема' },
    { to: '/jokes', label: '😂Шутка-минутка' }
]
</script>

<template>
    <nav>
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="nav-btn">
            {{ link.label }}
        </RouterLink>
    </nav>
</template>
