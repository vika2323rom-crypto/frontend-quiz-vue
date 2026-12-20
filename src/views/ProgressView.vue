<script setup>
import { useQuizStore } from '../stores/quiz'
import BaseCard from '../components/BaseCard.vue'
import QuestionsGate from '../components/QuestionsGate.vue'
import ProgressBar from '../components/ProgressBar.vue'

const quiz = useQuizStore()
</script>

<template>
    <QuestionsGate>
        <BaseCard>
            <template #title>Прогресс</template>
            <div class="progress-header">
                <p>{{ quiz.answeredCount }} из {{ quiz.total }} вопросов</p>
                <span>{{ quiz.progressPercent }}%</span>
            </div>
            <ProgressBar :percent="quiz.progressPercent" />
            <p>Правильных ответов пока: {{ quiz.correctCount }} из {{ quiz.total }}</p>
        </BaseCard>
    </QuestionsGate>
</template>
