export interface ApiClient {
  request<TResponse>(path: string, init?: RequestInit): Promise<TResponse>;
}

export class NotConfiguredApiClient implements ApiClient {
  async request<TResponse>(): Promise<TResponse> {
    throw new Error('Remote API is not configured for the local-first MVP.');
  }
}

export const apiClient = new NotConfiguredApiClient();
