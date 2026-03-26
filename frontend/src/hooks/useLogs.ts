import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/api'
import type { DailyLog, Activity } from '../types'

export function useLogs(petId: number) {
  return useQuery<DailyLog[]>({
    queryKey: ['logs', petId],
    queryFn: async () => {
      const res = await api.get<DailyLog[]>(`/pets/${petId}/logs`)
      return res.data
    },
    enabled: !!petId,
  })
}

export function useLog(petId: number, logId: number) {
  return useQuery<DailyLog>({
    queryKey: ['logs', petId, logId],
    queryFn: async () => {
      const res = await api.get<DailyLog>(`/pets/${petId}/logs/${logId}`)
      return res.data
    },
    enabled: !!petId && !!logId,
  })
}

export function useCreateLog(petId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<DailyLog, 'id' | 'pet_id' | 'activities'>) => {
      const res = await api.post<DailyLog>(`/pets/${petId}/logs`, data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['logs', petId] }),
  })
}

export function useCreateActivity(petId: number, logId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<Activity, 'id' | 'log_id'>) => {
      const res = await api.post<Activity>(`/pets/${petId}/logs/${logId}/activities`, data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['logs', petId] }),
  })
}
