export const formatDate = (date) => {
  if (!date) return ""
  return new Date(date).toLocaleDateString()
}

export const formatNumber = (number) => {
  if (typeof number !== "number") return "0"
  return number.toLocaleString()
}

export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength) + "..."
}

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

