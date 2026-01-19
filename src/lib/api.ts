import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://api.example.com/',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API error:', error.response?.data?.message || error.message)
    return Promise.reject(error)
  },
)
