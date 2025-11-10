import React from 'react';

const MovieCard = ({ movie, onEdit, onDelete }) => {
  const getRatingColor = (rating) => {
    if (rating >= 8) return '#4CAF50';
    if (rating >= 6) return '#FFC107';
    if (rating >= 4) return '#FF9800';
    return '#F44336';
  };

  // Image par défaut si aucune URL fournie
  const getImageUrl = () => {
    if (movie.imageUrl) return movie.imageUrl;
    return `https://tse2.mm.bing.net/th/id/OIP.6Z1WkAxa4B9kvWC59wffDQHaE8?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'=${encodeURIComponent(movie.title)}`;
  };

  return (
    <div className="movie-card">
      {/* SECTION IMAGE */}
      <div className="movie-image-container">
        <img 
          src={getImageUrl()} 
          alt={movie.title}
          className="movie-image"
          onError={(e) => {
            e.target.src = `https://tse2.mm.bing.net/th/id/OIF.yZdLNaPNxpyXkxBohN1lxQ?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3/ffffff?text=${encodeURIComponent(movie.title)}`;
          }}
        />
        {movie.rating && (
          <div 
            className="movie-rating-badge"
            style={{ backgroundColor: getRatingColor(movie.rating) }}
          >
            {movie.rating}/10
          </div>
        )}
      </div>

      <div className="movie-content">
        <div className="movie-header">
          <h3 className="movie-title">{movie.title}</h3>
          <div className="movie-year">{movie.year}</div>
        </div>

        <div className="movie-details">
          <div className="movie-genre">
            <span className="genre-tag">{movie.genre}</span>
          </div>
          
          {movie.description && (
            <div className="movie-description">
              {movie.description}
            </div>
          )}
        </div>

        <div className="movie-actions">
          <button 
            className="btn btn-edit"
            onClick={() => onEdit(movie)}
          >
             Modifier
          </button>
          <button 
            className="btn btn-delete"
            onClick={() => onDelete(movie.id)}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;