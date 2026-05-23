import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8080/api' })

export const flightService = {
    getAll: () => api.get('/flights'),
    create: (data) => api.post('/flights', data),
    update: (id, data) => api.put(`/flights/${id}`, data),
    delete: (id) => api.delete(`/flights/${id}`)
}

export const crewService = {
    getAll: () => api.get('/crew'),
    create: (data) => api.post('/crew', data),
    update: (id, data) => api.put(`/crew/${id}`, data),
    delete: (id) => api.delete(`/crew/${id}`)
}