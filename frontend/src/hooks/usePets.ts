import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/api'
import type { Pet } from '../types'

export function usePets() {
  return useQuery<Pet[]>({
    queryKey: ['pets'],
    queryFn: async () => {
      const res = await api.get<Pet[]>('/pets')
      return res.data
    },
  })
}

export function usePet(id: number) {
  return useQuery<Pet>({
    queryKey: ['pets', id],
    queryFn: async () => {
      const res = await api.get<Pet>(`/pets/${id}`)
      return res.data
    },
    enabled: !!id,
  })
}

export function useCreatePet() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<Pet, 'id' | 'owner_id'>) => {
      const res = await api.post<Pet>('/pets', data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pets'] }),
  })
}

export function useUpdatePet(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Pet>) => {
      const res = await api.put<Pet>(`/pets/${id}`, data)
      return res.data
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['pets'] })
      void qc.invalidateQueries({ queryKey: ['pets', id] })
    },
  })
}
