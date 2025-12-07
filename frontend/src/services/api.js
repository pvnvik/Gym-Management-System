import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

// Configure axios defaults
axios.defaults.baseURL = API_URL;

// Exercises API
export const exerciseAPI = {
  getAll: (params) => axios.get('/exercises', { params }),
  getById: (id) => axios.get(`/exercises/${id}`),
  create: (data) => axios.post('/exercises', data),
  update: (id, data) => axios.put(`/exercises/${id}`, data),
  delete: (id) => axios.delete(`/exercises/${id}`)
};

// Trainers API
export const trainerAPI = {
  getAll: () => axios.get('/trainers'),
  getById: (id) => axios.get(`/trainers/${id}`),
  create: (data) => axios.post('/trainers', data),
  update: (id, data) => axios.put(`/trainers/${id}`, data),
  delete: (id) => axios.delete(`/trainers/${id}`)
};

// Bookings API
export const bookingAPI = {
  getAll: () => axios.get('/bookings'),
  getMyBookings: () => axios.get('/bookings/my-bookings'),
  getById: (id) => axios.get(`/bookings/${id}`),
  create: (data) => axios.post('/bookings', data),
  update: (id, data) => axios.put(`/bookings/${id}`, data),
  delete: (id) => axios.delete(`/bookings/${id}`)
};

// Payments API
export const paymentAPI = {
  getAll: () => axios.get('/payments'),
  getMyPayments: () => axios.get('/payments/my-payments'),
  getById: (id) => axios.get(`/payments/${id}`),
  create: (data) => axios.post('/payments', data),
  processStripe: (data) => axios.post('/payments/stripe', data),
  updateStatus: (id, data) => axios.put(`/payments/${id}`, data)
};

// Users API
export const userAPI = {
  getAll: () => axios.get('/users'),
  getById: (id) => axios.get(`/users/${id}`),
  update: (id, data) => axios.put(`/users/${id}`, data),
  delete: (id) => axios.delete(`/users/${id}`)
};

// Nutrition API
export const nutritionAPI = {
  getAll: (params) => axios.get('/nutrition', { params }),
  getById: (id) => axios.get(`/nutrition/${id}`),
  create: (data) => axios.post('/nutrition', data),
  update: (id, data) => axios.put(`/nutrition/${id}`, data),
  delete: (id) => axios.delete(`/nutrition/${id}`)
};

export default {
  exerciseAPI,
  trainerAPI,
  bookingAPI,
  paymentAPI,
  userAPI,
  nutritionAPI
};
