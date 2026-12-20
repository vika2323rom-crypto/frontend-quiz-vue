<script setup>
import { ref, computed, watch } from 'vue'
import { useQuizStore } from '../stores/quiz'
import BaseCard from '../components/BaseCard.vue'
import QuestionsGate from '../components/QuestionsGate.vue'
import AnswerOption from '../components/AnswerOption.vue'

const quiz = useQuizStore()
const warning = ref('')

watch(() => quiz.currentIndex, () => {
    warning.value = ''
})

const feedback = computed(() => {
    if (!quiz.hasAnswered) return warning.value
    const q = quiz.currentQuestion
    return quiz.selectedAnswer === q.correctAnswerIndex
        ? 'Верно!'
        : 'Неверно. Правильный ответ: ' + q.options[q.correctAnswerIndex]
})

function optionState(index) {
    if (!quiz.hasAnswered) return 'idle'
    if (index === quiz.currentQuestion.correctAnswerIndex) return 'correct'
    if (index === quiz.selectedAnswer) return 'incorrect'
    return 'idle'
}

function goNext() {
    if (!quiz.nextQuestion()) warning.value = 'Сначала выбери вариант ответа!'
}
</script>

<template>
    <QuestionsGate>
        <BaseCard>
            <template #title>Вопрос {{ quiz.currentIndex + 1 }} из {{ quiz.total }}</template>
            <div class="quiz-question">
                <p>{{ quiz.currentQuestion.text }}</p>
                <AnswerOption
                    v-for="(option, index) in quiz.currentQuestion.options"
                    :key="option"
                    :text="option"
                    :state="optionState(index)"
                    :selected="quiz.selectedAnswer === index"
                    :disabled="quiz.hasAnswered"
                    @select="quiz.selectAnswer(index)"
                />
            </div>
            <p class="answer-warning" aria-live="polite">{{ feedback }}</p>
            <div class="quiz-actions">
                <button v-if="!quiz.isCompleted" class="question_btn" @click="goNext">Дальше</button>
                <template v-else>
                    <button class="question_btn" @click="quiz.reset()">Начать сначала</button>
                    <RouterLink to="/result" class="question_btn">Посмотреть результат</RouterLink>
                </template>
            </div>
        </BaseCard>
    </QuestionsGate>
</template>
