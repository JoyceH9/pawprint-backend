import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { Pet } from '../types';

export function usePets() {
  return useQuery<Pet[]>({
    queryKey: ['pets'],
    queryFn: async () => {
      const response = await api.get<Pet[]>('/pets');
      return response.data;
    },
  });
}

export function usePet(id: number) {
  return useQuery<Pet>({
    queryKey: ['pets', id],
    queryFn: async () => {
      const response = await api.get<Pet>(`/pets/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreatePet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Pet, 'id' | 'owner_id'>) => {
      const response = await api.post<Pet>('/pets', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] });
    },
  });
}

export function useUpdatePet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<Pet> }) => {
      const response = await api.put<Pet>(`/pets/${id}`, data);
      return response.data;
    },
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['pets', id] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
    },
  });
}
