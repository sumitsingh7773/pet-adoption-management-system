import axios from './axios';

export const getPets = () => axios.get('/pets');
export const getPet = (id) => axios.get(`/pets/${id}`);
export const addPet = (data) => axios.post('/pets', data);
export const updatePet = (id, data) => axios.put(`/pets/${id}`, data);
export const deletePet = (id) => axios.delete(`/pets/${id}`);
export const applyAdoption = (data) => axios.post('/adoptions', data);
