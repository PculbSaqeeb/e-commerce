import { Product } from '../types/product';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const productService = {
  getProducts: async (): Promise<Product[]> => {
    try {
      const response = await fetch(`${BASE_URL}/products?limit=500`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error in getProducts service:', error);
      throw error;
    }
  },
}
