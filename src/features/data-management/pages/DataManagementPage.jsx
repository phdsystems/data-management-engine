import React from "react"
import { DataManagementHeader } from "../components/DataManagementHeader"
import { useDatasets } from "../hooks"

const DataManagementPage = () => {
  const { 
    datasets, 
    loading, 
    error, 
    fetchDatasets,
    createDataset 
  } = useDatasets()

  const handleRefresh = () => {
    fetchDatasets()
  }

  const handleAddDataset = () => {
    // TODO: Open dataset form modal
    console.log("Add dataset clicked")
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-sm text-red-700">
            Error: {error}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <DataManagementHeader
        onRefresh={handleRefresh}
        onAddDataset={handleAddDataset}
        loading={loading}
        datasets={datasets}
      />
      
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}
      
      {!loading && datasets.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No datasets found
          </h3>
          <p className="text-gray-500">
            Get started by adding your first dataset.
          </p>
        </div>
      )}
    </div>
  )
}

export default DataManagementPage
