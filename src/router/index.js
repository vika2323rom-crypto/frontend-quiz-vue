import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import QuizView from '../views/QuizView.vue'
import ProgressView from '../views/ProgressView.vue'
import ResultView from '../views/ResultView.vue'
import ThemeView from '../views/ThemeView.vue'
import JokesView from '../views/JokesView.vue'

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/quiz', name: 'quiz', component: QuizView },
        { path: '/progress', name: 'progress', component: ProgressView },
        { path: '/result', name: 'result', component: ResultView },
        { path: '/theme', name: 'theme', component: ThemeView },
        { path: '/jokes', name: 'jokes', component: JokesView },
        { path: '/:pathMatch(.*)*', redirect: '/' }
    ]
})

export default router
