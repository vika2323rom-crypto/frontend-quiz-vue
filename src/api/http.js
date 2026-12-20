export async function fetchJson(url, timeoutMs = 10000) {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs)
    try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error('Ошибка HTTP: ' + response.status)
        return await response.json()
    } catch (error) {
        if (error.name === 'AbortError') throw new Error('Сервер не ответил за 10 секунд')
        if (error instanceof TypeError) throw new Error('Нет соединения с сервером')
        throw error
    } finally {
        clearTimeout(timeoutId)
    }
}
