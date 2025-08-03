class Storage {
  constructor(storage) {
    this.storage = storage
  }

  get(key, defaultValue = null) {
    try {
      const item = this.storage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`Error reading from storage (${key}):`, error)
      return defaultValue
    }
  }

  set(key, value) {
    try {
      this.storage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error writing to storage (${key}):`, error)
      return false
    }
  }

  remove(key) {
    try {
      this.storage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error removing from storage (${key}):`, error)
      return false
    }
  }

  clear() {
    try {
      this.storage.clear()
      return true
    } catch (error) {
      console.error("Error clearing storage:", error)
      return false
    }
  }

  has(key) {
    return this.storage.getItem(key) !== null
  }

  size() {
    return this.storage.length
  }
}

export const localStorage = new Storage(window.localStorage)
export const sessionStorage = new Storage(window.sessionStorage)

