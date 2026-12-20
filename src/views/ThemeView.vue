<script setup>
import { useTheme } from '../composables/useTheme'
import BaseCard from '../components/BaseCard.vue'

const { theme, setTheme } = useTheme()
const options = [
    { value: 'light', label: '☀️Светлая' },
    { value: 'dark', label: '🌙Тёмная' }
]
</script>

<template>
    <BaseCard>
        <template #title>Оформление</template>
        <div class="theme-options">
            <button
                v-for="option in options"
                :key="option.value"
                class="theme-btn"
                :class="{ 'is-active': theme === option.value }"
                :aria-pressed="theme === option.value"
                @click="setTheme(option.value)"
            >
                {{ option.label }}
            </button>
        </div>
    </BaseCard>
</template>
