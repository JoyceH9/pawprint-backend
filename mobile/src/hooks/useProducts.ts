import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { Product, ProductListItem, ProductReview } from '../types';

export interface ProductFilters {
  category?: string;
  brand?: string;
  function_tag?: string;
  ingredient_tag?: string;
  q?: string;
  page?: number;
  page_size?: number;
}

export function useProducts(filters: ProductFilters = {}) {
  return useQuery<ProductListItem[]>({
    queryKey: ['products', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.brand) params.append('brand', filters.brand);
      if (filters.function_tag) params.append('function_tag', filters.function_tag);
      if (filters.ingredient_tag) params.append('ingredient_tag', filters.ingredient_tag);
      if (filters.q) params.append('q', filters.q);
      if (filters.page) params.append('page', String(filters.page));
      if (filters.page_size) params.append('page_size', String(filters.page_size));
      const response = await api.get<ProductListItem[]>(`/products?${params.toString()}`);
      return response.data;
    },
  });
}

export function useProduct(id: number) {
  return useQuery<Product>({
    queryKey: ['products', id],
    queryFn: async () => {
      const response = await api.get<Product>(`/products/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useProductReviews(productId: number) {
  return useQuery<ProductReview[]>({
    queryKey: ['product-reviews', productId],
    queryFn: async () => {
      const response = await api.get<ProductReview[]>(`/products/${productId}/reviews`);
      return response.data;
    },
    enabled: !!productId,
  });
}

export interface CreateReviewPayload {
  rating: number;
  title?: string;
  content?: string;
}

export function useCreateReview(productId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateReviewPayload) => {
      const response = await api.post<ProductReview>(`/products/${productId}/reviews`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-reviews', productId] });
      queryClient.invalidateQueries({ queryKey: ['products', productId] });
    },
  });
}
