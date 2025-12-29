// API Module - Handles all API requests
const API = {
    // Auto-detect base URL based on current location
    get baseURL() {
        // Get base element if it exists
        const baseElement = document.querySelector('base');
        let baseUrl;
        
        if (baseElement && baseElement.href) {
            // Use base href if available
            baseUrl = baseElement.href;
        } else {
            // Fallback to window location
            baseUrl = window.location.href;
            
            // Remove query parameters
            if (baseUrl.includes('?')) {
                baseUrl = baseUrl.split('?')[0];
            }
            
            // Remove filename if present
            if (baseUrl.endsWith('.html')) {
                baseUrl = baseUrl.substring(0, baseUrl.lastIndexOf('/') + 1);
            }
            
            // Ensure trailing slash
            if (!baseUrl.endsWith('/')) {
                baseUrl += '/';
            }
        }
        
        // Remove trailing slash for API path
        baseUrl = baseUrl.replace(/\/$/, '');
        const apiUrl = `${baseUrl}/tables`;
        
        console.log('API Base URL:', apiUrl);
        return apiUrl;
    },

    // Generic fetch wrapper
    async request(endpoint, options = {}) {
        try {
            const url = `${this.baseURL}/${endpoint}`;
            console.log('API Request:', url); // Debug log
            
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });

            if (!response.ok && response.status !== 204) {
                const errorText = await response.text();
                console.error('API Error Response:', errorText);
                throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
            }

            if (response.status === 204) {
                return null;
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            // Show user-friendly error
            if (error.message.includes('Failed to fetch')) {
                throw new Error('Não foi possível conectar ao servidor. Verifique sua conexão.');
            }
            throw error;
        }
    },

    // Players
    async getPlayers(page = 1, limit = 100) {
        return await this.request(`players?page=${page}&limit=${limit}`);
    },

    async getPlayer(id) {
        return await this.request(`players/${id}`);
    },

    async createPlayer(data) {
        return await this.request('players', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    async updatePlayer(id, data) {
        return await this.request(`players/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    async patchPlayer(id, data) {
        return await this.request(`players/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    },

    async deletePlayer(id) {
        return await this.request(`players/${id}`, {
            method: 'DELETE'
        });
    },

    // Aircraft
    async getAircraft(page = 1, limit = 100) {
        return await this.request(`aircraft?page=${page}&limit=${limit}`);
    },

    async getAircraftById(id) {
        return await this.request(`aircraft/${id}`);
    },

    // Airports
    async getAirports(page = 1, limit = 100) {
        return await this.request(`airports?page=${page}&limit=${limit}`);
    },

    async getAirport(id) {
        return await this.request(`airports/${id}`);
    },

    // Contracts
    async getContracts(page = 1, limit = 100) {
        return await this.request(`contracts?page=${page}&limit=${limit}`);
    },

    async createContract(data) {
        return await this.request('contracts', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    async updateContract(id, data) {
        return await this.request(`contracts/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    async patchContract(id, data) {
        return await this.request(`contracts/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    },

    // Flights
    async getFlights(page = 1, limit = 100) {
        return await this.request(`flights?page=${page}&limit=${limit}`);
    },

    async createFlight(data) {
        return await this.request('flights', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
};
