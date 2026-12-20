<script setup>
defineProps({
    message: { type: String, required: true }
})
const emit = defineEmits(['retry'])
</script>

<template>
    <div class="state state-error" role="alert">
        <p>⚠️ {{ message }}</p>
        <button class="question_btn" @click="emit('retry')">Повторить</button>
    </div>
</template>
