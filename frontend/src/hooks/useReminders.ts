import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/api'
import type { Reminder } from '../types'

export function useReminders(petId: number) {
  return useQuery<Reminder[]>({
    queryKey: ['reminders', petId],
    queryFn: async () => {
      const res = await api.get<Reminder[]>(`/pets/${petId}/reminders`)
      return res.data
    },
    enabled: !!petId,
  })
}

export function useCreateReminder(petId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<Reminder, 'id' | 'pet_id'>) => {
      const res = await api.post<Reminder>(`/pets/${petId}/reminders`, data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reminders', petId] }),
  })
}

export function useUpdateReminder(petId: number, reminderId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Reminder>) => {
      const res = await api.put<Reminder>(`/pets/${petId}/reminders/${reminderId}`, data)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reminders', petId] }),
  })
}

export function useDeleteReminder(petId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (reminderId: number) => {
      await api.delete(`/pets/${petId}/reminders/${reminderId}`)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reminders', petId] }),
  })
}
