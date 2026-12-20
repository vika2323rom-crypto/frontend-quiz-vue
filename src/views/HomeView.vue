<script setup>
import { useQuizStore } from '../stores/quiz'
import BaseCard from '../components/BaseCard.vue'

const quiz = useQuizStore()
</script>

<template>
    <BaseCard>
        <div class="icon-wrapper"><span class="block_icon">🧠</span></div>
        <div class="text_wrapper">
            <h1>Хотите пройти тест по знаниям фронтенда?</h1>
            <p>
                Проверьте, насколько хорошо вы разбираетесь в HTML, CSS и JavaScript.
                <template v-if="quiz.total">Вопросов: {{ quiz.total }}, около 3 минут.</template>
            </p>
        </div>
        <div class="button_start_test">
            <RouterLink to="/quiz" class="button_start_test_quiz">
                {{ quiz.answeredCount ? 'Продолжить' : 'Начать' }}
            </RouterLink>
        </div>
    </BaseCard>
</template>
