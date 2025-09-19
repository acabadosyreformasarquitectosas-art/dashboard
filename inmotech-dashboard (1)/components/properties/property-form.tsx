"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, X, MapPin } from "lucide-react"

interface PropertyFormProps {
  property?: any
  onSubmit: (data: any) => void
  onCancel: () => void
  isLoading?: boolean
}

const propertyTypes = [
  { value: "casa", label: "Casa" },
  { value: "apartamento", label: "Apartamento" },
  { value: "apartaestudio", label: "Apartaestudio" },
  { value: "finca", label: "Finca" },
  { value: "terreno", label: "Terreno" },
  { value: "local", label: "Local Comercial" },
]

const stratos = [
  { value: "1", label: "Estrato 1" },
  { value: "2", label: "Estrato 2" },
  { value: "3", label: "Estrato 3" },
  { value: "4", label: "Estrato 4" },
  { value: "5", label: "Estrato 5" },
  { value: "6", label: "Estrato 6" },
]

export default function PropertyForm({ property, onSubmit, onCancel, isLoading = false }: PropertyFormProps) {
  const [formData, setFormData] = useState({
    title: property?.title || "",
    type: property?.type || "",
    price: property?.price || "",
    saleType: property?.saleType || "venta",
    bedrooms: property?.bedrooms || "",
    bathrooms: property?.bathrooms || "",
    parking: property?.parking || "",
    stratum: property?.stratum || "",
    area: property?.area || "",
    address: property?.address || "",
    description: property?.description || "",
    hasGarage: property?.hasGarage || false,
    images: property?.images || [],
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [dragActive, setDragActive] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) newErrors.title = "El título es requerido"
    if (!formData.type) newErrors.type = "El tipo de inmueble es requerido"
    if (!formData.price.trim()) newErrors.price = "El precio es requerido"
    if (!formData.address.trim()) newErrors.address = "La dirección es requerida"
    if (!formData.area.trim()) newErrors.area = "El área es requerida"

    // Validate numeric fields
    if (formData.price && isNaN(Number(formData.price.replace(/[^0-9]/g, "")))) {
      newErrors.price = "El precio debe ser un número válido"
    }
    if (formData.area && isNaN(Number(formData.area))) {
      newErrors.area = "El área debe ser un número válido"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleImageUpload = (files: FileList | null) => {
    if (files) {
      const newImages = Array.from(files).map((file) => ({
        id: Date.now() + Math.random(),
        file,
        url: URL.createObjectURL(file),
      }))
      setFormData((prev) => ({ ...prev, images: [...prev.images, ...newImages] }))
    }
  }

  const removeImage = (imageId: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((img: any) => img.id !== imageId),
    }))
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    handleImageUpload(e.dataTransfer.files)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
        <div className="md:col-span-2">
          <Label htmlFor="title">Título del Inmueble *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            placeholder="Ej: Apartamento moderno en zona rosa"
            className={errors.title ? "border-destructive" : ""}
          />
          {errors.title && <p className="text-sm text-destructive mt-1">{errors.title}</p>}
        </div>

        {/* Type */}
        <div>
          <Label htmlFor="type">Tipo de Inmueble *</Label>
          <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
            <SelectTrigger className={errors.type ? "border-destructive" : ""}>
              <SelectValue placeholder="Seleccionar tipo" />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.type && <p className="text-sm text-destructive mt-1">{errors.type}</p>}
        </div>

        {/* Sale Type */}
        <div>
          <Label htmlFor="saleType">Tipo de Operación</Label>
          <Select value={formData.saleType} onValueChange={(value) => handleInputChange("saleType", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="venta">Venta</SelectItem>
              <SelectItem value="arriendo">Arriendo</SelectItem>
              <SelectItem value="ambos">Venta y Arriendo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price */}
        <div>
          <Label htmlFor="price">Precio *</Label>
          <Input
            id="price"
            value={formData.price}
            onChange={(e) => handleInputChange("price", e.target.value)}
            placeholder="Ej: 450000000"
            className={errors.price ? "border-destructive" : ""}
          />
          {errors.price && <p className="text-sm text-destructive mt-1">{errors.price}</p>}
        </div>

        {/* Area */}
        <div>
          <Label htmlFor="area">Área (m²) *</Label>
          <Input
            id="area"
            type="number"
            value={formData.area}
            onChange={(e) => handleInputChange("area", e.target.value)}
            placeholder="Ej: 120"
            className={errors.area ? "border-destructive" : ""}
          />
          {errors.area && <p className="text-sm text-destructive mt-1">{errors.area}</p>}
        </div>

        {/* Bedrooms */}
        <div>
          <Label htmlFor="bedrooms">Habitaciones</Label>
          <Input
            id="bedrooms"
            type="number"
            min="0"
            value={formData.bedrooms}
            onChange={(e) => handleInputChange("bedrooms", e.target.value)}
            placeholder="Ej: 3"
          />
        </div>

        {/* Bathrooms */}
        <div>
          <Label htmlFor="bathrooms">Baños</Label>
          <Input
            id="bathrooms"
            type="number"
            min="0"
            value={formData.bathrooms}
            onChange={(e) => handleInputChange("bathrooms", e.target.value)}
            placeholder="Ej: 2"
          />
        </div>

        {/* Parking */}
        <div>
          <Label htmlFor="parking">Parqueaderos</Label>
          <Input
            id="parking"
            type="number"
            min="0"
            value={formData.parking}
            onChange={(e) => handleInputChange("parking", e.target.value)}
            placeholder="Ej: 1"
          />
        </div>

        {/* Stratum */}
        <div>
          <Label htmlFor="stratum">Estrato</Label>
          <Select value={formData.stratum} onValueChange={(value) => handleInputChange("stratum", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar estrato" />
            </SelectTrigger>
            <SelectContent>
              {stratos.map((estrato) => (
                <SelectItem key={estrato.value} value={estrato.value}>
                  {estrato.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <Label htmlFor="address">Dirección *</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              placeholder="Ej: Carrera 15 #93-47, Chapinero, Bogotá"
              className={`pl-10 ${errors.address ? "border-destructive" : ""}`}
            />
          </div>
          {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
        </div>

        {/* Garage Checkbox */}
        <div className="md:col-span-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="hasGarage"
              checked={formData.hasGarage}
              onCheckedChange={(checked) => handleInputChange("hasGarage", checked)}
            />
            <Label htmlFor="hasGarage">Tiene garaje</Label>
          </div>
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <Label htmlFor="description">Descripción</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            placeholder="Describe las características principales del inmueble..."
            rows={4}
          />
        </div>

        {/* Image Upload */}
        <div className="md:col-span-2">
          <Label>Imágenes</Label>
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-2">
              Arrastra las imágenes aquí o{" "}
              <label className="text-primary cursor-pointer hover:underline">
                selecciona archivos
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e.target.files)}
                />
              </label>
            </p>
            <p className="text-xs text-muted-foreground">PNG, JPG, JPEG hasta 5MB cada una</p>
          </div>

          {/* Image Preview */}
          {formData.images.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              {formData.images.map((image: any) => (
                <div key={image.id} className="relative group">
                  <img
                    src={image.url || "/placeholder.svg"}
                    alt="Preview"
                    className="w-full h-24 object-cover rounded-lg border border-border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeImage(image.id)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-4 pt-6 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
          {isLoading ? "Guardando..." : property ? "Actualizar" : "Crear Inmueble"}
        </Button>
      </div>
    </form>
  )
}
