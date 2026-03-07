import { getToken, refreshToken } from "@/lib/auth/keycloak";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

interface RequestOptions extends RequestInit {
	params?: Record<string, string>;
}

interface ApiError {
	message: string;
	status: number;
	data?: unknown;
}

class ApiClient {
	private baseUrl: string;

	constructor(baseUrl: string) {
		this.baseUrl = baseUrl;
	}

	private async getAuthHeaders(): Promise<HeadersInit> {
		const token = getToken();

		if (!token) {
			// Try to refresh the token
			const refreshed = await refreshToken();
			if (!refreshed) {
				throw new Error("Authentication required");
			}
		}

		const currentToken = getToken();
		return currentToken
			? {
					Authorization: `Bearer ${currentToken}`,
					"Content-Type": "application/json",
				}
			: {
					"Content-Type": "application/json",
				};
	}

	private buildUrl(endpoint: string, params?: Record<string, string>): string {
		const url = new URL(`${this.baseUrl}${endpoint}`);

		if (params) {
			Object.entries(params).forEach(([key, value]) => {
				url.searchParams.append(key, value);
			});
		}

		return url.toString();
	}

	private async handleResponse<T>(response: Response): Promise<T> {
		if (!response.ok) {
			const error: ApiError = {
				message: response.statusText,
				status: response.status,
			};

			try {
				error.data = await response.json();
			} catch {
				// Response might not be JSON
			}

			throw error;
		}

		// Handle empty responses
		const contentType = response.headers.get("content-type");
		if (!contentType || !contentType.includes("application/json")) {
			return {} as T;
		}

		return response.json();
	}

	async get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
		const headers = await this.getAuthHeaders();
		const url = this.buildUrl(endpoint, options?.params);

		const response = await fetch(url, {
			method: "GET",
			headers,
			...options,
		});

		return this.handleResponse<T>(response);
	}

	async post<T>(
		endpoint: string,
		data?: unknown,
		options?: RequestOptions,
	): Promise<T> {
		const headers = await this.getAuthHeaders();
		const url = this.buildUrl(endpoint, options?.params);

		const response = await fetch(url, {
			method: "POST",
			headers,
			body: data ? JSON.stringify(data) : undefined,
			...options,
		});

		return this.handleResponse<T>(response);
	}

	async put<T>(
		endpoint: string,
		data?: unknown,
		options?: RequestOptions,
	): Promise<T> {
		const headers = await this.getAuthHeaders();
		const url = this.buildUrl(endpoint, options?.params);

		const response = await fetch(url, {
			method: "PUT",
			headers,
			body: data ? JSON.stringify(data) : undefined,
			...options,
		});

		return this.handleResponse<T>(response);
	}

	async patch<T>(
		endpoint: string,
		data?: unknown,
		options?: RequestOptions,
	): Promise<T> {
		const headers = await this.getAuthHeaders();
		const url = this.buildUrl(endpoint, options?.params);

		const response = await fetch(url, {
			method: "PATCH",
			headers,
			body: data ? JSON.stringify(data) : undefined,
			...options,
		});

		return this.handleResponse<T>(response);
	}

	async delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
		const headers = await this.getAuthHeaders();
		const url = this.buildUrl(endpoint, options?.params);

		const response = await fetch(url, {
			method: "DELETE",
			headers,
			...options,
		});

		return this.handleResponse<T>(response);
	}
}

export const apiClient = new ApiClient(API_BASE_URL);

export default apiClient;
