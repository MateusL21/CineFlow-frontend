import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../types/Movie';
import { movieApi } from '../../api/movieApi';
import MovieCard from '../../components/MovieCard/MovieCard';
import './Home.css'; // ✅ .css normal

const Home: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await movieApi.getAllMovies();
        setMovies(data);
      } catch (err) {
        setError('Erro ao carregar filmes. Verifique se o backend está rodando.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const handleMovieClick = (movieId: number) => {
    navigate(`/movie/${movieId}`);
  };

  if (loading) {
    return (
      <div className="loading-container"> {/* ✅ Classe normal */}
        <div className="loading-spinner"></div> {/* ✅ Classe normal */}
        <p>Carregando filmes em cartaz...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container"> {/* ✅ Classe normal */}
        <p className="error-message">{error}</p> {/* ✅ Classe normal */}
        <button className="retry-button" onClick={() => window.location.reload()}> {/* ✅ Classe normal */}
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="home"> {/* ✅ Classe normal */}
      <div className="movies-grid"> {/* ✅ Classe normal */}
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
        ))}
      </div>
    </div>
  );
};

export default Home;