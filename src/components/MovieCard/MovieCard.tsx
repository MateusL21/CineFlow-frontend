import React from 'react';
import type { Movie } from '../../types/Movie';
import { getImageUrl } from '../../utils/imageUrl';
import './MovieCard.css'; // ✅ .css normal

interface MovieCardProps {
  movie: Movie;
  onClick: (id: number) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const voteAverage = movie.voteAverage.toFixed(1);
  const voteColor = movie.voteAverage >= 7 ? 'high' : movie.voteAverage >= 5 ? 'medium' : 'low';

  return (
    <div className="movie-card" onClick={() => onClick(movie.id)}> {/* ✅ Classe normal */}
      <div className="movie-poster"> {/* ✅ Classe normal */}
        <img 
          src={getImageUrl(movie.posterPath)} 
          alt={movie.title}
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/500x750?text=Sem+Poster';
          }}
        />
        <div className={`movie-rating ${voteColor}`}> {/* ✅ Classe normal */}
          ⭐ {voteAverage}
        </div>
      </div>
      <div className="movie-info"> {/* ✅ Classe normal */}
        <h3 className="movie-title">{movie.title}</h3> {/* ✅ Classe normal */}
        <p className="movie-release-date"> {/* ✅ Classe normal */}
          {new Date(movie.releaseDate).toLocaleDateString('pt-BR')}
        </p>
        <p className="movie-overview"> {/* ✅ Classe normal */}
          {movie.overview?.slice(0, 120)}...
        </p>
      </div>
    </div>
  );
};

export default MovieCard;