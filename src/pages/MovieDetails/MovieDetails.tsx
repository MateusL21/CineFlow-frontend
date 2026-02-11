import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Movie } from '../../types/Movie';
import { movieApi } from '../../api/movieApi';
import { getImageUrl } from '../../utils/imageUrl';
import './MovieDetails.css';

const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await movieApi.getMovieById(parseInt(id));
        setMovie(data);
      } catch (err) {
        setError('Erro ao carregar detalhes do filme.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const handleGoBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Carregando detalhes do filme...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="error-container">
        <p className="error-message">{error || 'Filme não encontrado'}</p>
        <button className="back-button" onClick={handleGoBack}>
          Voltar para home
        </button>
      </div>
    );
  }

  const voteColor = movie.voteAverage >= 7 ? 'high' : movie.voteAverage >= 5 ? 'medium' : 'low';
  const releaseYear = new Date(movie.releaseDate).getFullYear();
  const formattedDate = new Date(movie.releaseDate).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  // Função para gerar estrelas baseadas na nota
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = rating % 2 >= 1;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="star star-filled">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="star star-half">½</span>);
      } else {
        stars.push(<span key={i} className="star star-empty">★</span>);
      }
    }
    return stars;
  };

  return (
    <div className="movie-details">
      <button className="back-button" onClick={handleGoBack}>
        Voltar
      </button>
      
      <div className="movie-details-content">
        <div className="movie-details-poster">
          <img 
            src={getImageUrl(movie.posterPath, 'original')} 
            alt={movie.title}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://via.placeholder.com/500x750?text=Sem+Poster';
            }}
          />
          <div className={`movie-details-rating-badge ${voteColor}`}>
            <span>⭐</span>
            <span>{movie.voteAverage.toFixed(1)}</span>
          </div>
        </div>
        
        <div className="movie-details-info">
          <h1 className="movie-details-title">{movie.title}</h1>
          
          <div className="movie-details-meta">
            <span className="movie-details-year">{releaseYear}</span>
            <div className="movie-details-rating">
              <span>{movie.voteAverage.toFixed(1)}</span>
              <div className="stars-container">
                {renderStars(movie.voteAverage)}
              </div>
            </div>
          </div>

          <div className="movie-details-additional">
            <div className="info-card">
              <div className="info-icon">📅</div>
              <div className="info-content">
                <span className="info-label">Lançamento</span>
                <span className="info-value">{formattedDate}</span>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">🎬</div>
              <div className="info-content">
                <span className="info-label">Nota</span>
                <span className="info-value">{movie.voteAverage.toFixed(1)}/10</span>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">📽️</div>
              <div className="info-content">
                <span className="info-label">ID do Filme</span>
                <span className="info-value">#{movie.id}</span>
              </div>
            </div>
          </div>
          
          <div className="movie-details-overview">
            <h3>Sinopse</h3>
            <p>{movie.overview || 'Sinopse não disponível para este filme.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;