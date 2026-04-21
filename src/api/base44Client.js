const API_BASE = 'http://localhost:4000/api';

class EntityClient {
    constructor(endpoint) {
        this.endpoint = endpoint;
    }

    async list(sort = '', limit = null) {
        // In a real app we'd pass sort/limit to query params, for now just fetch all
        const res = await fetch(`${API_BASE}/${this.endpoint}`);
        if (!res.ok) throw new Error(`Failed to fetch ${this.endpoint}`);
        return await res.json();
    }

    async get(id) {
        const res = await fetch(`${API_BASE}/${this.endpoint}/${id}`);
        if (!res.ok) throw new Error(`Failed to fetch ${this.endpoint} with id ${id}`);
        return await res.json();
    }

    async create(data) {
        const res = await fetch(`${API_BASE}/${this.endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(`Failed to create ${this.endpoint}`);
        return await res.json();
    }

    async update(id, data) {
        const res = await fetch(`${API_BASE}/${this.endpoint}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(`Failed to update ${this.endpoint}`);
        return await res.json();
    }

    async delete(id) {
        const res = await fetch(`${API_BASE}/${this.endpoint}/${id}`, {
            method: 'DELETE'
        });
        if (!res.ok) throw new Error(`Failed to delete ${this.endpoint}`);
        return await res.json();
    }
}

export const base44 = {
    entities: {
        Product: new EntityClient('products'),
        Category: new EntityClient('categories')
    },
    integrations: {
        Core: {
            UploadFile: async ({ file }) => {
                const formData = new FormData();
                formData.append('file', file);
                const res = await fetch(`${API_BASE}/upload`, {
                    method: 'POST',
                    body: formData
                });
                if (!res.ok) throw new Error('Failed to upload file');
                return await res.json();
            }
        }
    }
};
