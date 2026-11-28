import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { adminService } from '@services/admin'
import { uploadProductImage } from '@services/upload'
import { Loader2, ArrowLeft, Image as ImageIcon, X } from 'lucide-react'

export default function AdminProductForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEditing = !!id

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
    prod_id: '',
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  // Load product data if editing
  useEffect(() => {
    if (isEditing) {
      const loadProduct = async () => {
        try {
          setLoading(true)
          const product = await adminService.getProduct(parseInt(id!))
          setFormData({
            name: product.name,
            price: String(product.price),
            description: product.description,
            image: product.image,
            prod_id: product.prod_id,
          })
          setImagePreview(product.image)
        } catch (err) {
          setError('Failed to load product')
          console.error(err)
        } finally {
          setLoading(false)
        }
      }
      loadProduct()
    } else {
      setLoading(false)
    }
  }, [id, isEditing])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB')
      return
    }

    setImageFile(file)

    // Create local preview
    const previewUrl = URL.createObjectURL(file)
    setImagePreview(previewUrl)
    setFormData(prev => ({ ...prev, image: previewUrl }))

    // Upload to Supabase Storage
    try {
      setUploading(true)
      const publicUrl = await uploadProductImage(file)
      setFormData(prev => ({ ...prev, image: publicUrl }))
    } catch (err) {
      console.error('Upload failed:', err)
      alert('Failed to upload image. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
    setFormData(prev => ({ ...prev, image: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validate required fields
    if (!formData.name.trim()) { setError('Name is required'); return }
    if (!formData.price || parseFloat(formData.price) <= 0) { setError('Valid price is required'); return }
    if (!formData.description.trim()) { setError('Description is required'); return }
    if (!formData.image.trim()) { setError('Image is required'); return }
    if (!formData.prod_id.trim()) { setError('Product ID is required'); return }

    try {
      setSaving(true)
      const productData = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        description: formData.description.trim(),
        image: formData.image.trim(),
        prod_id: formData.prod_id.trim().toUpperCase(),
      }

      if (isEditing) {
        await adminService.updateProduct(parseInt(id!), productData)
      } else {
        await adminService.createProduct(productData)
      }

      navigate('/admin/products')
    } catch (err: unknown) {
      console.error('Save failed:', err)
      const message = err instanceof Error ? err.message : 'Failed to save product'
      setError(message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin h-12 w-12 text-primary-600" />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {isEditing ? 'Update product details' : 'Fill in the details to create a new product'}
          </p>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {isEditing ? 'Edit Product' : 'Add New Product'}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {isEditing ? 'Update product details' : 'Fill in the details to create a new product'}
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Product Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Enter product name"
            required
          />
        </div>

        {/* Price */}
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Price (₹) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Enter price"
            min="0"
            step="0.01"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Enter product description"
            required
          />
        </div>

        {/* Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Product Image <span className="text-red-500">*</span>
          </label>
          <div className="space-y-4">
            {/* Image Upload Area */}
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-4 md:p-6 text-center hover:border-primary-400 transition-colors relative">
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {imagePreview ? (
                <div className="relative inline-block max-w-full">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-w-full max-h-[200px] md:max-h-48 object-contain rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    disabled={uploading || saving}
                    className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <ImageIcon size={48} className="text-gray-400 dark:text-gray-600" />
                  <div className="text-gray-600 dark:text-gray-400 text-center">
                    <p className="font-medium">Click to upload or drag and drop</p>
                    <p className="text-sm">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              )}
              {uploading && (
                <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                  <Loader2 className="animate-spin h-8 w-8 text-white" />
                </div>
              )}
            </div>

            {/* Current Image URL (for editing) */}
            {(isEditing && formData.image && !imageFile) && (
              <p className="text-sm text-gray-500 dark:text-gray-400 break-all">
                Current: <span className="font-mono text-xs">{formData.image}</span>
              </p>
            )}
          </div>
        </div>

        {/* Product ID */}
        <div>
          <label htmlFor="prod_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Product ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="prod_id"
            name="prod_id"
            value={formData.prod_id}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., OPPO-F25"
            required
            disabled={isEditing} // Don't allow changing prod_id after creation
          />
          {isEditing && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Product ID cannot be changed after creation</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Link
            to="/admin/products"
            className="px-6 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {saving ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Saving...
              </>
            ) : (
              <>
                Save {isEditing ? 'Changes' : 'Product'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}