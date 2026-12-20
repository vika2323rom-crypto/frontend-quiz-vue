import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useRequest } from '../composables/useRequest'
import { usePersistedRef } from '../composables/usePersistedRef'
import { fetchQuestions } from '../api/quizApi'

export const useQuizStore = defineStore('quiz', () => {
    const { data, loading, error, run } = useRequest(fetchQuestions)

    const progress = usePersistedRef(
        'quiz-progress',
        { currentIndex: 0, answers: [] },
        (v) => v && Number.isInteger(v.currentIndex) && Array.isArray(v.answers)
    )

    const questions = computed(() => data.value ?? [])
    const total = computed(() => questions.value.length)
    const currentIndex = computed(() => progress.value.currentIndex)
    const currentQuestion = computed(() => questions.value[currentIndex.value])
    const selectedAnswer = computed(() => progress.value.answers[currentIndex.value])
    const hasAnswered = computed(() => selectedAnswer.value !== undefined)
    const answeredCount = computed(() => progress.value.answers.length)
    const isCompleted = computed(() => total.value > 0 && answeredCount.value === total.value)
    const correctCount = computed(() =>
        progress.value.answers.filter((answer, i) => answer === questions.value[i]?.correctAnswerIndex).length
    )
    const progressPercent = computed(() =>
        total.value ? Math.round(answeredCount.value / total.value * 100) : 0
    )

    function isProgressValid() {
        const { currentIndex, answers } = progress.value
        return currentIndex >= 0 && currentIndex < total.value &&
            answers.length <= total.value &&
            (answers.length === currentIndex || answers.length === currentIndex + 1) &&
            answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < questions.value[i].options.length)
    }

    async function loadQuestions() {
        await run()
        if (!error.value && !isProgressValid()) reset()
    }

    function selectAnswer(answerIndex) {
        if (hasAnswered.value) return
        progress.value.answers.push(answerIndex)
    }

    function nextQuestion() {
        if (!hasAnswered.value) return false
        if (!isCompleted.value) progress.value.currentIndex++
        return true
    }

    function reset() {
        progress.value = { currentIndex: 0, answers: [] }
    }

    return {
        loading, error, questions, total, currentIndex, currentQuestion, selectedAnswer,
        hasAnswered, answeredCount, isCompleted, correctCount, progressPercent,
        loadQuestions, selectAnswer, nextQuestion, reset
    }
})
