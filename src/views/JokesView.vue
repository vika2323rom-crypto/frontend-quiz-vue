<script setup>
import { useJoke } from '../composables/useJoke'
import BaseCard from '../components/BaseCard.vue'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'

const { lastJoke, loading, error, loadJoke } = useJoke()
</script>

<template>
    <BaseCard>
        <template #title>🤡 шутки 🤡 (на английском)</template>
        <p>Нажми кнопку, чтобы увидеть шутку про программистов</p>
        <button class="question_btn" :disabled="loading" @click="loadJoke">Хочу шутку</button>

        <LoadingState v-if="loading" text="Загружаю шутку..." />
        <ErrorState v-else-if="error" :message="'Не удалось загрузить шутку. ' + error" @retry="loadJoke" />
        <div v-else-if="lastJoke" class="joke-card">
            <span class="joke-icon">💬</span>
            <p class="joke-text" aria-live="polite">{{ lastJoke }}</p>
        </div>
    </BaseCard>
</template>
