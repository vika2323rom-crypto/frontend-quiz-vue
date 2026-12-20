import { watch } from 'vue'
import { usePersistedRef } from './usePersistedRef'

const theme = usePersistedRef('quiz-theme', 'light', (v) => ['light', 'dark'].includes(v))

watch(theme, (value) => {
    document.body.classList.toggle('dark-theme', value === 'dark')
}, { immediate: true })

export function useTheme() {
    function setTheme(value) {
        theme.value = value
    }
    return { theme, setTheme }
}
