import { createClient as createBase44Client } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

// Base44 API base URL – overridden by environment variable
const API_BASE = import.meta.env.VITE_BASE44_APP_BASE_URL;
if (!API_BASE) {
  throw new Error('Missing VITE_BASE44_APP_BASE_URL env variable. Please set it in Vercel.');
}
const API_URL = `${API_BASE}/api`;

class EntityClient {
  constructor(endpoint) {
    this.endpoint = endpoint;
  }

  async list(sort = '', limit = null) {
    // Build query string if sort/limit provided (for future use)
    let url = `${API_URL}/${this.endpoint}`;
    const params = new URLSearchParams();
    if (sort) params.append('sort', sort);
    if (limit !== null) params.append('limit', limit.toString());
    if (params.size) url += `?${params.toString()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${this.endpoint}`);
    return await res.json();
  }

  async get(id) {
    const res = await fetch(`${API_URL}/${this.endpoint}/${id}`);
    if (!res.ok) throw new Error(`Failed to fetch ${this.endpoint} with id ${id}`);
    return await res.json();
  }

  async create(data) {
    const res = await fetch(`${API_URL}/${this.endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Failed to create ${this.endpoint}`);
    return await res.json();
  }

  async update(id, data) {
    const res = await fetch(`${API_URL}/${this.endpoint}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Failed to update ${this.endpoint}`);
    return await res.json();
  }

  async delete(id) {
    const res = await fetch(`${API_URL}/${this.endpoint}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error(`Failed to delete ${this.endpoint}`);
    return await res.json();
  }
}

// Setup Base44 SDK client for file uploads (and potentially other SDK features)
const base44Client = createBase44Client({
  serverUrl: API_BASE,
  appId: appParams.appId,
  token: appParams.token,
});

export const base44 = {
  entities: {
    Product: new EntityClient('products'),
    Category: new EntityClient('categories'),
  },
  integrations: {
    Core: {
      UploadFile: async ({ file }) => {
        try {
          const res = await base44Client.integrations.Core.UploadFile({ file });
          // axios returns a response object; handle HTTP errors manually
          if (!res || res.status >= 400) {
            const message = (res && res.data && res.data.error) || 'Failed to upload file';
            throw new Error(message);
          }
          return res.data;
        } catch (err) {
          // Preserve error message from SDK or fallback
          throw err;
        }
      },
    },
  },
};