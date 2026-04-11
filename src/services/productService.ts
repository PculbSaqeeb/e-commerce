import { Product, Category } from '../types/product';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const productService = {
  getProducts: async (categoryId?: number, offset: number = 0, limit: number = 9): Promise<Product[]> => {
    try {
      // Build the URL with pagination and optional category filtering
      let url = `${BASE_URL}/products?offset=${offset}&limit=${limit}`;
      
      if (categoryId) {
        url += `&categoryId=${categoryId}`;
      }
        
      const response = await fetch(url);
      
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

  getProductsCount: async (categoryId?: number): Promise<number> => {
    try {
      let url = `${BASE_URL}/products`;
      if (categoryId) {
        url += `?categoryId=${categoryId}`;
      }
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch count');
      const data = await response.json();
      return data.length;
    } catch (error) {
      console.error('Error in getProductsCount:', error);
      return 0;
    }
  },

  getCategories: async (): Promise<Category[]> => {
    try {
      const response = await fetch(`${BASE_URL}/categories`);
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      return await response.json();
    } catch (error) {
      console.error('Error in getCategories service:', error);
      throw error;
    }
  },

  getProductById: async (id: number): Promise<Product> => {
    try {
      const response = await fetch(`${BASE_URL}/products/${id}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch product with id ${id}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error in getProductById service (${id}):`, error);
      throw error;
    }
  }
};
