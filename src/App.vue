<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'
import { useQuizStore } from './stores/quiz'
import { storageError } from './composables/usePersistedRef'
import './composables/useTheme'

const route = useRoute()
const quiz = useQuizStore()

onMounted(() => quiz.loadQuestions())
</script>

<template>
    <AppHeader />
    <p v-if="storageError" class="storage-warning" role="status">
        Не удалось прочитать или сохранить данные. Проверь настройки хранилища браузера.
    </p>
    <div class="layout">
        <AppSidebar v-if="route.name !== 'home'" />
        <main>
            <RouterView />
        </main>
    </div>
</template>
