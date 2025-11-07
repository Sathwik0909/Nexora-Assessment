import axios from "axios";

const API = "http://localhost:5000/api";

export const fetchProducts = async () => (await axios.get(`${API}/products`)).data;
export const fetchCart = async () => (await axios.get(`${API}/cart`)).data;
export const addOrUpdateCart = async (id, qty) => (await axios.post(`${API}/cart`, { productId: id, qty })).data;
export const removeFromCart = async (id) => (await axios.delete(`${API}/cart/${id}`)).data;
export const doCheckout = async (name, email) =>
  (await axios.post(`${API}/checkout`, { name, email })).data;


