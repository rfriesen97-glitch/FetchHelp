"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Upload, X, File, Image, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface UploadInputProps {
  value: string[]
  onChange: (files: string[]) => void
  maxFiles?: number
  acceptedTypes?: string[]
  maxSizeBytes?: number
  className?: string
}

export function UploadInput({ 
  value = [], 
  onChange, 
  maxFiles = 3, 
  acceptedTypes = ["image/*", ".pdf", ".doc", ".docx"],
  maxSizeBytes = 5 * 1024 * 1024, // 5MB
  className 
}: UploadInputProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (files: FileList | null) => {
    if (!files) return
    
    setError(null)
    const newFiles: string[] = []
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      
      // Check file count
      if (value.length + newFiles.length >= maxFiles) {
        setError(`Maximum ${maxFiles} files allowed`)
        break
      }
      
      // Check file size
      if (file.size > maxSizeBytes) {
        setError(`File "${file.name}" is too large. Maximum size is ${Math.round(maxSizeBytes / 1024 / 1024)}MB`)
        continue
      }
      
      // Mock file upload - in production, upload to S3 or similar
      const mockUrl = `https://example.com/uploads/${Date.now()}-${file.name}`
      newFiles.push(mockUrl)
    }
    
    if (newFiles.length > 0) {
      onChange([...value, ...newFiles])
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const removeFile = (index: number) => {
    const newFiles = value.filter((_, i) => i !== index)
    onChange(newFiles)
  }

  const getFileIcon = (url: string) => {
    const extension = url.split('.').pop()?.toLowerCase()
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension || '')) {
      return <Image className="w-4 h-4" />
    }
    return <File className="w-4 h-4" />
  }

  const getFileName = (url: string) => {
    return url.split('/').pop() || 'Unknown file'
  }

  return (
    <div className={className}>
      {/* Upload Area */}
      <Card 
        className={`border-2 border-dashed transition-colors ${
          isDragging 
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
            : 'border-gray-300 dark:border-gray-600'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <CardContent className="p-6">
          <div className="text-center">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={value.length >= maxFiles}
              >
                Choose Files
              </Button>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                or drag and drop files here
              </p>
            </div>
            <div className="mt-2 text-xs text-gray-500">
              Up to {maxFiles} files, max {Math.round(maxSizeBytes / 1024 / 1024)}MB each
            </div>
            <div className="mt-1 text-xs text-gray-500">
              Supported: Images, PDF, Word documents
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        onChange={(e) => handleFileSelect(e.target.files)}
        className="hidden"
      />

      {/* Error Message */}
      {error && (
        <Alert variant="destructive" className="mt-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Uploaded Files */}
      {value.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium">Uploaded Files ({value.length}/{maxFiles})</p>
          {value.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center gap-2">
                {getFileIcon(file)}
                <span className="text-sm truncate max-w-xs">{getFileName(file)}</span>
                <Badge variant="secondary" className="text-xs">
                  Uploaded
                </Badge>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeFile(index)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}