let useFallbackStorage = false

export function setUseFallbackStorage(value) {
  useFallbackStorage = Boolean(value)
}

export function isUsingFallbackStorage() {
  return useFallbackStorage
}
