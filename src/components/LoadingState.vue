<script setup>
defineProps({
    text: { type: String, default: 'Загрузка...' }
})
</script>

<template>
    <div class="state" role="status">
        <span class="spinner"></span>
        <p>{{ text }}</p>
    </div>
</template>
