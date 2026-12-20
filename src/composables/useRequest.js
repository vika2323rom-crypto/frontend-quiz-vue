import { ref } from 'vue'

export function useRequest(requestFn) {
    const data = ref(null)
    const loading = ref(false)
    const error = ref('')

    async function run() {
        loading.value = true
        error.value = ''
        try {
            data.value = await requestFn()
        } catch (e) {
            error.value = e.message
        } finally {
            loading.value = false
        }
    }

    return { data, loading, error, run }
}
