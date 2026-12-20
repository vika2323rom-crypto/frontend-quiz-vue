<script setup>
defineProps({
    text: { type: String, required: true },
    state: { type: String, default: 'idle' },
    selected: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false }
})
const emit = defineEmits(['select'])
</script>

<template>
    <button
        class="quiz-btn"
        :class="{ 'answer-correct': state === 'correct', 'answer-incorrect': state === 'incorrect' }"
        :disabled="disabled"
        :aria-pressed="selected"
        @click="emit('select')"
    >
        {{ text }}
    </button>
</template>
