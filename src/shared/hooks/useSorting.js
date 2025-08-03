import { useState, useMemo } from "react"

export const useSorting = (data = [], initialSort = { field: null, direction: "asc" }) => {
  const [sortConfig, setSortConfig] = useState(initialSort)

  const sortedData = useMemo(() => {
    if (!sortConfig.field) return data

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.field]
      const bValue = b[sortConfig.field]

      if (aValue === null || aValue === undefined) return 1
      if (bValue === null || bValue === undefined) return -1

      if (typeof aValue === "string" && typeof bValue === "string") {
        const comparison = aValue.localeCompare(bValue)
        return sortConfig.direction === "asc" ? comparison : -comparison
      }

      if (aValue < bValue) {
        return sortConfig.direction === "asc" ? -1 : 1
      }
      if (aValue > bValue) {
        return sortConfig.direction === "asc" ? 1 : -1
      }
      return 0
    })
  }, [data, sortConfig])

  const sort = (field) => {
    setSortConfig(prevConfig => ({
      field,
      direction:
        prevConfig.field === field && prevConfig.direction === "asc"
          ? "desc"
          : "asc",
    }))
  }

  const resetSort = () => {
    setSortConfig(initialSort)
  }

  return {
    sortedData,
    sortConfig,
    sort,
    resetSort,
  }
}

