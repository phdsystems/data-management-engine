import { useState, useMemo } from "react"

export const useFiltering = (data = [], initialFilters = {}) => {
  const [filters, setFilters] = useState(initialFilters)

  const filteredData = useMemo(() => {
    return data.filter(item => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value || value === "" || value === "all") return true
        
        const itemValue = item[key]
        
        if (typeof value === "string") {
          return String(itemValue).toLowerCase().includes(value.toLowerCase())
        }
        
        return itemValue === value
      })
    })
  }, [data, filters])

  const setFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }))
  }

  const clearFilter = (key) => {
    setFilters(prev => {
      const newFilters = { ...prev }
      delete newFilters[key]
      return newFilters
    })
  }

  const clearAllFilters = () => {
    setFilters({})
  }

  const hasActiveFilters = Object.values(filters).some(
    value => value !== "" && value !== "all" && value != null
  )

  return {
    filteredData,
    filters,
    setFilter,
    clearFilter,
    clearAllFilters,
    hasActiveFilters,
  }
}

