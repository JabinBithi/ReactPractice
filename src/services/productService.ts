import axios from "axios";
import type { Product } from "../models/Product";

const API_BASE_URL = "https://localhost:44383/api/Product";

export const getProducts = async (): Promise<Product[]> => {
  const response = await axios.get<Product[]>(
    `${API_BASE_URL}/get`
    
  );
 
  return response.data;
};

 
export const addProduct = async (
  product: Product
): Promise<Product> => {
  const response = await axios.post<Product>(
    `${API_BASE_URL}/add`,
    product
  );

  return response.data;
};

export const getProductById = async (id: number) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

export const updateProduct = async (
  id: number,
  product: Product
) => {
  const response = await axios.put(
    `${API_BASE_URL}/update/${id}`,
    product
  );
console.log("Update response:", response);
  return response.data;
};

export const deleteProduct = async (id: number) => {
  return await axios.delete(
    `${API_BASE_URL}/delete/${id}`
  );
};