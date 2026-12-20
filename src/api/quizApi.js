import { fetchJson } from './http'

function isValidQuestion(q) {
    return q && typeof q.text === 'string' &&
        Array.isArray(q.options) && q.options.length >= 2 &&
        Number.isInteger(q.correctAnswerIndex) &&
        q.correctAnswerIndex >= 0 && q.correctAnswerIndex < q.options.length
}

export async function fetchQuestions() {
    const data = await fetchJson(import.meta.env.BASE_URL + 'questions.json')
    if (!Array.isArray(data) || data.length === 0 || !data.every(isValidQuestion)) {
        throw new Error('Сервер вернул вопросы в неверном формате')
    }
    return data
}

export async function fetchJoke() {
    const data = await fetchJson('https://v2.jokeapi.dev/joke/Programming?type=single&safe-mode')
    if (data.error || typeof data.joke !== 'string' || !data.joke.trim()) {
        throw new Error('Сервис не вернул шутку')
    }
    return data.joke
}
