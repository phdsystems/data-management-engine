import { apiClient } from "@shared/utils/api"
import { API_ENDPOINTS } from "@shared/utils/constants"

export const datasetApi = {
  getAll: async () => {
    const response = await apiClient.get(API_ENDPOINTS.DATASETS)
    return response.data
  },

  getById: async (id) => {
    const response = await apiClient.get(`${API_ENDPOINTS.DATASETS}/${id}`)
    return response.data
  },

  create: async (data) => {
    const response = await apiClient.post(API_ENDPOINTS.DATASETS, data)
    return response.data
  },

  update: async (id, data) => {
    const response = await apiClient.put(`${API_ENDPOINTS.DATASETS}/${id}`, data)
    return response.data
  },

  delete: async (id) => {
    const response = await apiClient.delete(`${API_ENDPOINTS.DATASETS}/${id}`)
    return response.data
  },

  uploadFile: async (file, metadata) => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("metadata", JSON.stringify(metadata))

    const response = await apiClient.post(
      `${API_ENDPOINTS.DATASETS}/upload`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    )
    return response.data
  },
}

