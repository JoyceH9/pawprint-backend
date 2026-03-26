import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { DailyLog, Activity } from '../types';

export function useDailyLogs(petId: number) {
  return useQuery<DailyLog[]>({
    queryKey: ['logs', petId],
    queryFn: async () => {
      const response = await api.get<DailyLog[]>(`/pets/${petId}/logs`);
      return response.data;
    },
    enabled: !!petId,
  });
}

export function useDailyLog(petId: number, date: string) {
  return useQuery<DailyLog>({
    queryKey: ['logs', petId, date],
    queryFn: async () => {
      const response = await api.get<DailyLog>(`/pets/${petId}/logs/${date}`);
      return response.data;
    },
    enabled: !!petId && !!date,
  });
}

export function useCreateLog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ petId, data }: { petId: number; data: Omit<DailyLog, 'id' | 'pet_id' | 'activities'> }) => {
      const response = await api.post<DailyLog>(`/pets/${petId}/logs`, data);
      return response.data;
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['logs', petId] });
    },
  });
}

export function useCreateActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ logId, petId, data }: { logId: number; petId: number; data: Omit<Activity, 'id' | 'log_id'> }) => {
      const response = await api.post<Activity>(`/logs/${logId}/activities`, data);
      return response.data;
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['logs', petId] });
    },
  });
}
