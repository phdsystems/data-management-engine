import React, { useCallback } from "react"
import { Upload, File, X } from "lucide-react"
import { Button } from "@shared/components/ui"

const FileUploader = ({ 
  onFileSelect, 
  acceptedTypes = [], 
  maxSize = 10,
  multiple = false 
}) => {
  const handleFileChange = useCallback((event) => {
    const files = Array.from(event.target.files || [])
    
    // Validate files
    const validFiles = files.filter(file => {
      if (acceptedTypes.length > 0 && !acceptedTypes.includes(file.type)) {
        console.warn(`File type ${file.type} not accepted`)
        return false
      }
      
      if (file.size > maxSize * 1024 * 1024) {
        console.warn(`File size ${file.size} exceeds ${maxSize}MB`)
        return false
      }
      
      return true
    })
    
    if (validFiles.length > 0) {
      onFileSelect(multiple ? validFiles : validFiles[0])
    }
  }, [acceptedTypes, maxSize, multiple, onFileSelect])

  return (
    <div className="w-full">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
        <Upload className="mx-auto h-12 w-12 text-gray-400" />
        <div className="mt-4">
          <label
            htmlFor="file-upload"
            className="cursor-pointer rounded-md bg-white font-medium text-blue-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 hover:text-blue-500"
          >
            <span>Upload a file</span>
            <input
              id="file-upload"
              name="file-upload"
              type="file"
              className="sr-only"
              multiple={multiple}
              accept={acceptedTypes.join(",")}
              onChange={handleFileChange}
            />
          </label>
          <p className="pl-1 inline">or drag and drop</p>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {acceptedTypes.length > 0 && (
            <>Supported: {acceptedTypes.join(", ")} • </>
          )}
          Max {maxSize}MB
        </p>
      </div>
    </div>
  )
}

export default FileUploader
