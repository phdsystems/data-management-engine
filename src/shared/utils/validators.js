export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value !== ""
}

export const validateMinLength = (value, minLength) => {
  return value && value.length >= minLength
}

export const validateUrl = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export const validateFileSize = (file, maxSizeInMB) => {
  if (!file) return false
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024
  return file.size <= maxSizeInBytes
}

export const validateFileType = (file, allowedTypes) => {
  if (!file) return false
  return allowedTypes.includes(file.type)
}

