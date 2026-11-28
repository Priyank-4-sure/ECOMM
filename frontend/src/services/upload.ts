import { supabase } from './supabase'

export async function uploadProductImage(file: File): Promise<string> {
  // Generate unique filename
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
  const filePath = `products/${fileName}`

  const { error } = await supabase.storage
    .from('product-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) {
    throw new Error(`Upload failed: ${error.message}`)
  }

  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('product-images')
    .getPublicUrl(filePath)

  return publicUrl
}

export async function deleteProductImage(url: string): Promise<void> {
  // Extract file path from public URL
  const urlObj = new URL(url)
  const pathParts = urlObj.pathname.split('/product-images/')
  if (pathParts.length !== 2) return

  const filePath = pathParts[1]

  const { error } = await supabase.storage
    .from('product-images')
    .remove([filePath])

  if (error) {
    console.warn('Failed to delete image:', error.message)
  }
}