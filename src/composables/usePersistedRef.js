import { ref, watch } from 'vue'

export const storageError = ref(false)

export function usePersistedRef(key, defaultValue, isValid = () => true) {
    let initial = defaultValue
    try {
        const raw = localStorage.getItem(key)
        if (raw !== null) {
            const parsed = JSON.parse(raw)
            if (isValid(parsed)) initial = parsed
        }
    } catch {
        storageError.value = true
    }

    const value = ref(initial)

    watch(value, (newValue) => {
        try {
            localStorage.setItem(key, JSON.stringify(newValue))
        } catch {
            storageError.value = true
        }
    }, { deep: true })

    return value
}
