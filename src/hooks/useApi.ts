// hooks/useApi.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '../utils/apiRequests';

type ApiParams = {
  key: string;
  url: string;
  options?: object;
};

export const useApi = ({ key, url, options = {} }: ApiParams) => {
  return useQuery({
    queryKey: [key],
    queryFn: async () => {
      const res = await apiRequest({ url, method: 'GET' });

      // ✅ Throw error if API response has success=false
      if (res?.success === false) {
        throw new Error(res?.message || 'Something went wrong');
      }

      return res;
    },
    ...options,
  });
};

// ----------------- Mutation Hook -----------------

type MutationParams = {
  url: string;
  method: 'POST' | 'PUT' | 'PATCH' | 'DELETE';
};

export const useMutationApi = ({ url, method }: MutationParams) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (body: any) => {
      const res = await apiRequest({ url, method, body });

      // ✅ Throw error if API response has success=false
      if (res?.success === false) {
        throw new Error(res?.message || 'Something went wrong');
      }

      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });
};
