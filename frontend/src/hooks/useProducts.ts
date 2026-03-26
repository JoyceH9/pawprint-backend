import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/api'
import type { Product, ProductListItem, ProductReview } from '../types'

export interface ProductFilters {
  category?: 'cat_food' | 'cat_treats'
  brand?: string
  function_tag?: string
  ingredient_tag?: string
  q?: string
  page?: number
  page_size?: number
}

export function useProducts(filters: ProductFilters = {}) {
  return useQuery<ProductListItem[]>({
    queryKey: ['products', filters],
    queryFn: async () => {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== undefined && v !== '')
      )
      const { data } = await api.get('/products', { params })
      return data
    },
  })
}

export function useProduct(id: number | string) {
  return useQuery<Product>({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await api.get(`/products/${id}`)
      return data
    },
    enabled: !!id,
  })
}

export function useCreateProduct() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: Partial<Product>) => api.post('/products', body).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useProductReviews(productId: number | string) {
  return useQuery<ProductReview[]>({
    queryKey: ['product-reviews', productId],
    queryFn: async () => {
      const { data } = await api.get(`/products/${productId}/reviews`)
      return data
    },
    enabled: !!productId,
  })
}

export function useCreateReview(productId: number | string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { rating: number; title?: string; content?: string }) =>
      api.post(`/products/${productId}/reviews`, body).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['product-reviews', productId] })
      qc.invalidateQueries({ queryKey: ['product', productId] })
    },
  })
}

export function useDeleteReview(productId: number | string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (reviewId: number) =>
      api.delete(`/products/${productId}/reviews/${reviewId}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['product-reviews', productId] })
      qc.invalidateQueries({ queryKey: ['product', productId] })
    },
  })
}

export function useProductMeta(
  category: string | undefined,
  tagType: 'function' | 'ingredient' | 'brands'
) {
  return useQuery<string[]>({
    queryKey: ['product-meta', category, tagType],
    queryFn: async () => {
      if (tagType === 'brands') {
        const { data } = await api.get('/products/meta/brands', {
          params: category ? { category } : {},
        })
        return data
      }
      const { data } = await api.get('/products/meta/tags', {
        params: { tag_type: tagType, ...(category ? { category } : {}) },
      })
      return data
    },
  })
}
