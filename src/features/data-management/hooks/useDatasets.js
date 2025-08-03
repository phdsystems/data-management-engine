import { useState, useEffect } from "react"
import { datasetApi } from "../services/datasetApi"

export const useDatasets = () => {
  const [datasets, setDatasets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDatasets = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await datasetApi.getAll()
      setDatasets(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const createDataset = async (datasetData) => {
    try {
      const newDataset = await datasetApi.create(datasetData)
      setDatasets(prev => [...prev, newDataset])
      return newDataset
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const updateDataset = async (id, datasetData) => {
    try {
      const updatedDataset = await datasetApi.update(id, datasetData)
      setDatasets(prev => 
        prev.map(d => d.id === id ? updatedDataset : d)
      )
      return updatedDataset
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const deleteDataset = async (id) => {
    try {
      await datasetApi.delete(id)
      setDatasets(prev => prev.filter(d => d.id !== id))
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  useEffect(() => {
    fetchDatasets()
  }, [])

  return {
    datasets,
    loading,
    error,
    fetchDatasets,
    createDataset,
    updateDataset,
    deleteDataset,
  }
}

