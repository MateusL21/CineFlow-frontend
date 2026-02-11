import type { Movie } from '../types/Movie';

const API_BASE_URL = 'http://localhost:8080'; // Spring Boot na porta 8080

export const movieApi = {
  getAllMovies: async (): Promise<Movie[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Filmes carregados:', data);
      return data;
    } catch (error) {
      console.error('❌ Erro ao buscar filmes:', error);
      throw error;
    }
  },

  getMovieById: async (id: number): Promise<Movie> => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log(`✅ Filme ${id} carregado:`, data);
      return data;
    } catch (error) {
      console.error(`❌ Erro ao buscar filme ${id}:`, error);
      throw error;
    }
  }
};