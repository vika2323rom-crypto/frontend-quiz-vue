<script setup>
import { useQuizStore } from '../stores/quiz'
import BaseCard from './BaseCard.vue'
import LoadingState from './LoadingState.vue'
import ErrorState from './ErrorState.vue'

const quiz = useQuizStore()
</script>

<template>
    <BaseCard v-if="quiz.loading">
        <LoadingState text="Загружаю вопросы..." />
    </BaseCard>
    <BaseCard v-else-if="quiz.error">
        <ErrorState :message="'Не удалось загрузить вопросы. ' + quiz.error" @retry="quiz.loadQuestions()" />
    </BaseCard>
    <slot v-else-if="quiz.total" />
</template>
