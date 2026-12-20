<script setup>
defineProps({
    percent: { type: Number, required: true }
})
</script>

<template>
    <div class="progress-bar">
        <div class="progress-bar-fill" :style="{ width: percent + '%' }"></div>
    </div>
</template>
