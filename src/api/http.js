export async function fetchJson(url, timeoutMs = 10000) {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

    let response
    try {
        response = await fetch(url, { signal: controller.signal })
    } catch (error) {
        throw new Error(error.name === 'AbortError'
            ? 'Сервер не ответил за 10 секунд'
            : 'Нет соединения с сервером')
    } finally {
        clearTimeout(timeoutId)
    }

    if (!response.ok) throw new Error('Ошибка HTTP: ' + response.status)

    try {
        return await response.json()
    } catch {
        throw new Error('Сервер вернул некорректные данные')
    }
}