<script setup>
import { computed } from 'vue'
import { useQuizStore } from '../stores/quiz'
import BaseCard from '../components/BaseCard.vue'
import QuestionsGate from '../components/QuestionsGate.vue'

const quiz = useQuizStore()

const comments = [
    'У тебя всё получится! Повтори материал и попробуй снова.',
    'Думаю, стоит попробовать снова!',
    'Попробуй повторить материал и пройти ещё раз!',
    'Это хороший результат!',
    'Отличный результат!',
    'Ну ты прямо фронтенд-разработчик!'
]

const comment = computed(() => {
    if (!quiz.isCompleted) return 'Досрочный просмотр — результат обновится после всех ответов.'
    const index = Math.round(quiz.correctCount / quiz.total * (comments.length - 1))
    return comments[index]
})
</script>

<template>
    <QuestionsGate>
        <BaseCard>
            <template #title>Результат {{ quiz.isCompleted ? '(завершён)' : '(пока не завершён)' }}</template>
            <div class="result-text">{{ quiz.correctCount }}/{{ quiz.total }}</div>
            <p>{{ comment }}</p>
        </BaseCard>
    </QuestionsGate>
</template>
