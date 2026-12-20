import { useRequest } from './useRequest'
import { usePersistedRef } from './usePersistedRef'
import { fetchJoke } from '../api/quizApi'

export function useJoke() {
    const lastJoke = usePersistedRef('quiz-last-joke', '', (v) => typeof v === 'string')
    const { data, loading, error, run } = useRequest(fetchJoke)

    async function loadJoke() {
        await run()
        if (!error.value) lastJoke.value = data.value
    }

    return { lastJoke, loading, error, loadJoke }
}
