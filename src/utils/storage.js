const STORAGE_KEY = 'wyze-bundle-system'

export function saveBundleToStorage(payload) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
}

export function loadBundleFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}
