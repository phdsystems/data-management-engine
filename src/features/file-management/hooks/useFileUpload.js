import { useState, useCallback } from "react"

export const useFileUpload = () => {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState(null)

  const uploadFile = useCallback(async (file, endpoint) => {
    setIsUploading(true)
    setUploadError(null)
    setUploadProgress(0)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        // Add progress tracking if needed
      })

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`)
      }

      const result = await response.json()
      setUploadProgress(100)
      return result
    } catch (error) {
      setUploadError(error.message)
      throw error
    } finally {
      setIsUploading(false)
    }
  }, [])

  return {
    uploadFile,
    uploadProgress,
    isUploading,
    uploadError,
  }
}

