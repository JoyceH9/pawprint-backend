import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { Vaccination, Deworming, VetVisit } from '../types';

export function useVaccinations(petId: number) {
  return useQuery<Vaccination[]>({
    queryKey: ['vaccinations', petId],
    queryFn: async () => {
      const response = await api.get<Vaccination[]>(`/pets/${petId}/vaccinations`);
      return response.data;
    },
    enabled: !!petId,
  });
}

export function useDewormings(petId: number) {
  return useQuery<Deworming[]>({
    queryKey: ['dewormings', petId],
    queryFn: async () => {
      const response = await api.get<Deworming[]>(`/pets/${petId}/dewormings`);
      return response.data;
    },
    enabled: !!petId,
  });
}

export function useVetVisits(petId: number) {
  return useQuery<VetVisit[]>({
    queryKey: ['vetvisits', petId],
    queryFn: async () => {
      const response = await api.get<VetVisit[]>(`/pets/${petId}/vet-visits`);
      return response.data;
    },
    enabled: !!petId,
  });
}

export function useCreateVaccination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ petId, data }: { petId: number; data: Omit<Vaccination, 'id' | 'pet_id'> }) => {
      const response = await api.post<Vaccination>(`/pets/${petId}/vaccinations`, data);
      return response.data;
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['vaccinations', petId] });
    },
  });
}

export function useCreateDeworming() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ petId, data }: { petId: number; data: Omit<Deworming, 'id' | 'pet_id'> }) => {
      const response = await api.post<Deworming>(`/pets/${petId}/dewormings`, data);
      return response.data;
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['dewormings', petId] });
    },
  });
}

export function useCreateVetVisit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ petId, data }: { petId: number; data: Omit<VetVisit, 'id' | 'pet_id'> }) => {
      const response = await api.post<VetVisit>(`/pets/${petId}/vet-visits`, data);
      return response.data;
    },
    onSuccess: (_data, { petId }) => {
      queryClient.invalidateQueries({ queryKey: ['vetvisits', petId] });
    },
  });
}
