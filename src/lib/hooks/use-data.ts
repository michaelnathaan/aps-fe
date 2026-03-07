import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/api/api-client";
import type { ApiResponse, PaginatedResponse } from "@/lib/types";

// Generic hook for fetching data
export function useData<T>(
	key: string[],
	endpoint: string,
	options?: {
		enabled?: boolean;
		staleTime?: number;
		params?: Record<string, string>;
	},
) {
	return useQuery({
		queryKey: key,
		queryFn: () => apiClient.get<ApiResponse<T>>(endpoint, { params: options?.params }),
		enabled: options?.enabled ?? true,
		staleTime: options?.staleTime ?? 30 * 1000,
	});
}

// Generic hook for fetching paginated data
export function usePaginatedData<T>(
	key: string[],
	endpoint: string,
	options?: {
		page?: number;
		limit?: number;
		enabled?: boolean;
		staleTime?: number;
		params?: Record<string, string>;
	},
) {
	const params = {
		page: String(options?.page ?? 1),
		limit: String(options?.limit ?? 10),
		...options?.params,
	};

	return useQuery({
		queryKey: [...key, params],
		queryFn: () => apiClient.get<PaginatedResponse<T>>(endpoint, { params }),
		enabled: options?.enabled ?? true,
		staleTime: options?.staleTime ?? 30 * 1000,
	});
}

// Generic hook for creating data
export function useCreateData<TData, TResponse = ApiResponse<TData>>(
	endpoint: string,
	options?: {
		onSuccess?: (data: TResponse) => void;
		onError?: (error: Error) => void;
		invalidateKeys?: string[][];
	},
) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: TData) => apiClient.post<TResponse>(endpoint, data),
		onSuccess: (data) => {
			options?.invalidateKeys?.forEach((key) => {
				queryClient.invalidateQueries({ queryKey: key });
			});
			options?.onSuccess?.(data);
		},
		onError: options?.onError,
	});
}

// Generic hook for updating data
export function useUpdateData<TData, TResponse = ApiResponse<TData>>(
	endpoint: string,
	options?: {
		onSuccess?: (data: TResponse) => void;
		onError?: (error: Error) => void;
		invalidateKeys?: string[][];
	},
) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }: { id: string; data: Partial<TData> }) =>
			apiClient.put<TResponse>(`${endpoint}/${id}`, data),
		onSuccess: (data) => {
			options?.invalidateKeys?.forEach((key) => {
				queryClient.invalidateQueries({ queryKey: key });
			});
			options?.onSuccess?.(data);
		},
		onError: options?.onError,
	});
}

// Generic hook for deleting data
export function useDeleteData<TResponse = ApiResponse<null>>(
	endpoint: string,
	options?: {
		onSuccess?: (data: TResponse) => void;
		onError?: (error: Error) => void;
		invalidateKeys?: string[][];
	},
) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => apiClient.delete<TResponse>(`${endpoint}/${id}`),
		onSuccess: (data) => {
			options?.invalidateKeys?.forEach((key) => {
				queryClient.invalidateQueries({ queryKey: key });
			});
			options?.onSuccess?.(data);
		},
		onError: options?.onError,
	});
}
