import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/api'
import type { Vaccination, Deworming, VetVisit } from '../types'

export function useVaccinations(petId: number) {
  return useQuery<Vaccination[]>({
    queryKey: ['vaccinations', petId],
    queryFn: async () => {
      const res = await api.get<Vaccination[]>(`/pets/${petId}/vaccinations`)
      return res.data
    },
    enabled: !!petId,
  })
}

export function useDeworming(petId: number) {
  return useQuery<Deworming[]>({
    queryKey: ['deworming', petId],
    queryFn: async () => {
      const res = await api.get<Deworming[]>(`/pets/${petId}/deworming`)
      return res.data
    },
    enabled: !!petId,
  })
}

export function useVetVisits(petId: number) {
  return useQuery<VetVisit[]>({
    queryKey: ['vetVisits', petId],
    queryFn: async () => {
      const res = await api.get<VetVisit[]>(`/pets/${petId}/vet-visits`)
      return res.data
    },
    enabled: !!petId,
  })
}

export function useCreateVaccination(petId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<Vaccination, 'id' | 'pet_id'>) => {
      const res = await api.post<Vaccination>(`/pets/${petId}/vaccinations`, data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vaccinations', petId] }),
  })
}

export function useCreateDeworming(petId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<Deworming, 'id' | 'pet_id'>) => {
      const res = await api.post<Deworming>(`/pets/${petId}/deworming`, data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['deworming', petId] }),
  })
}

export function useCreateVetVisit(petId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<VetVisit, 'id' | 'pet_id'>) => {
      const res = await api.post<VetVisit>(`/pets/${petId}/vet-visits`, data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vetVisits', petId] }),
  })
}
