"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowLeft, 
  ArrowRight, 
  Upload, 
  X, 
  MapPin, 
  Calendar,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Camera
} from "lucide-react"
import { jobSchema, type JobInput } from "@/lib/validations"

const mockCategories = [
  { id: "1", name: "Tech Support", slug: "tech-support" },
  { id: "2", name: "Handyman", slug: "handyman" },
  { id: "3", name: "Moving & Delivery", slug: "moving-delivery" },
  { id: "4", name: "Cleaning", slug: "cleaning" },
  { id: "5", name: "Yard Work", slug: "yard-work" },
  { id: "6", name: "Pet Care", slug: "pet-care" },
  { id: "7", name: "Errands", slug: "errands" }
]

export default function PostJobPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  
  const [formData, setFormData] = useState<Partial<JobInput>>({
    title: "",
    description: "",
    categoryId: "",
    budgetType: "FIXED",
    budget: undefined,
    location: "",
    address: "",
    isRemote: false,
    desiredDate: undefined
  })

  const [uploadedImages, setUploadedImages] = useState<string[]>([])

  // Redirect if not customer
  if (session && session.user.role !== "CUSTOMER") {
    router.push("/dashboard")
    return null
  }

  const steps = [
    { number: 1, title: "Basics", description: "Title, category, and photos" },
    { number: 2, title: "Scope", description: "Description, budget, and location" },
    { number: 3, title: "Review", description: "Preview and publish" }
  ]

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      // Mock image upload - in real app, upload to S3 or similar
      const newImages = Array.from(files).map((file, index) => 
        `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop&crop=center&auto=format&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&${index}`
      )
      setUploadedImages([...uploadedImages, ...newImages])
    }
  }

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setError("")

    try {
      // Validate form data
      const validatedData = jobSchema.parse({
        ...formData,
        desiredDate: formData.desiredDate ? new Date(formData.desiredDate) : undefined
      })

      // Mock API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Redirect to job detail page
      router.push("/jobs/my-jobs")
    } catch (err: any) {
      setError(err.message || "Failed to post job")
    } finally {
      setIsSubmitting(false)
    }
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.title && formData.categoryId
      case 2:
        return formData.description && formData.budgetType && (formData.budget || formData.budgetType === "HOURLY")
      case 3:
        return true
      default:
        return false
    }
  }

  const selectedCategory = mockCategories.find(cat => cat.id === formData.categoryId)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Post a Job
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Get help with your task by posting a job
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  currentStep >= step.number
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "border-gray-300 text-gray-400"
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    step.number
                  )}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.number ? "text-blue-600" : "text-gray-400"
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    currentStep > step.number ? "bg-blue-600" : "bg-gray-300"
                  }`} />
                )}
              </div>
            ))}
          </div>
          <Progress value={(currentStep / 3) * 100} className="h-2" />
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Step 1: Basics */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Job Basics</CardTitle>
              <CardDescription>
                Start with a clear title and select the right category
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Fix leaky kitchen faucet"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
                <p className="text-xs text-gray-500">
                  Be specific and descriptive. Good titles get more bids.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.categoryId}
                  onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCategories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label>Photos (Optional)</Label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6">
                  <div className="text-center">
                    <Camera className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <label htmlFor="images" className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Add photos to help workers understand your job
                        </span>
                        <input
                          id="images"
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageUpload}
                        />
                        <Button variant="outline" className="mt-2" asChild>
                          <span>
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Photos
                          </span>
                        </Button>
                      </label>
                    </div>
                  </div>
                </div>

                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Scope */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Job Scope & Details</CardTitle>
              <CardDescription>
                Provide details about what you need done
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what you need done, any special requirements, and what success looks like..."
                  rows={5}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                <p className="text-xs text-gray-500">
                  Include specific details, timeline, and any materials/tools needed.
                </p>
              </div>

              <div className="space-y-4">
                <Label>Budget *</Label>
                <RadioGroup
                  value={formData.budgetType}
                  onValueChange={(value: "FIXED" | "HOURLY") => 
                    setFormData({ ...formData, budgetType: value })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="FIXED" id="fixed" />
                    <Label htmlFor="fixed">Fixed Price</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="HOURLY" id="hourly" />
                    <Label htmlFor="hourly">Hourly Rate</Label>
                  </div>
                </RadioGroup>

                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <Input
                    type="number"
                    placeholder={formData.budgetType === "FIXED" ? "Total budget" : "Per hour"}
                    value={formData.budget || ""}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      budget: e.target.value ? parseFloat(e.target.value) : undefined 
                    })}
                  />
                  <span className="text-sm text-gray-500">
                    {formData.budgetType === "HOURLY" ? "per hour" : "total"}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Location</Label>
                <div className="flex items-center space-x-2 mb-4">
                  <Checkbox
                    id="remote"
                    checked={formData.isRemote}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, isRemote: checked as boolean })
                    }
                  />
                  <Label htmlFor="remote">This job can be done remotely</Label>
                </div>

                {!formData.isRemote && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="City, State"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      />
                    </div>
                    <Input
                      placeholder="Street address (optional)"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="desiredDate">When do you need this done?</Label>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <Input
                    id="desiredDate"
                    type="date"
                    value={formData.desiredDate ? new Date(formData.desiredDate).toISOString().split('T')[0] : ""}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      desiredDate: e.target.value ? new Date(e.target.value) : undefined 
                    })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Review */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Review & Publish</CardTitle>
              <CardDescription>
                Review your job posting before publishing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Job Preview */}
                <div className="border rounded-lg p-6 bg-gray-50 dark:bg-gray-800">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {formData.title}
                      </h3>
                      {selectedCategory && (
                        <Badge variant="secondary" className="mt-2">
                          {selectedCategory.name}
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        ${formData.budget}
                        {formData.budgetType === "HOURLY" && (
                          <span className="text-sm font-normal">/hr</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {formData.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {formData.isRemote ? "Remote" : formData.location || "Location not specified"}
                      </span>
                    </div>
                    {formData.desiredDate && (
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>
                          Needed by {new Date(formData.desiredDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {uploadedImages.length > 0 && (
                    <div className="mt-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {uploadedImages.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Job image ${index + 1}`}
                            className="w-full h-20 object-cover rounded"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Publishing Info */}
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                    What happens next?
                  </h4>
                  <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                    <li>• Your job will be visible to workers in your area</li>
                    <li>• Workers will submit bids with their price and timeline</li>
                    <li>• You can review bids and choose the best worker</li>
                    <li>• Payment is held securely until work is completed</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {currentStep < 3 ? (
            <Button
              onClick={handleNext}
              disabled={!isStepValid(currentStep)}
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !isStepValid(currentStep)}
            >
              {isSubmitting ? "Publishing..." : "Publish Job"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}