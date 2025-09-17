import axios from "axios";

const API_URL = "http://localhost:5181/api/Contact";

export const getAllContact = () => axios.get(API_URL);
export const addContact = (employee) => axios.post(API_URL, employee);
export const deleteContact = (id) => axios.delete(`${API_URL}/${id}`);
export const updateContact = (id, updatedContact) => axios.put(`${API_URL}/${id}`,updatedContact);