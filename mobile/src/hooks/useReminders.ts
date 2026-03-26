import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { Reminder } from '../types';

export function useReminders(petId: number) {
  return useQuery<Reminder[]>({
    queryKey: ['reminders', petId],
    queryFn: async () => {
      const response = await api.get<Reminder[]>(`/pets/${petId}/reminders`);
      return response.data;
    },
    enabled: !!petId,
  });
}

export function useCreateReminder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ petId, data }: { petId: number; data: Omit<Reminder, 'id' | 'pet_id'> }) => {
      const response = await api.post<Reminder>(`/pets/${petId}/reminders`, data);
      return response.data;
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['reminders', petId] });
    },
  });
}

export function useUpdateReminder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, petId, data }: { id: number; petId: number; data: Partial<Reminder> }) => {
      const response = await api.put<Reminder>(`/reminders/${id}`, data);
      return response.data;
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['reminders', petId] });
    },
  });
}

export function useDeleteReminder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, petId }: { id: number; petId: number }) => {
      await api.delete(`/reminders/${id}`);
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['reminders', petId] });
    },
  });
}
