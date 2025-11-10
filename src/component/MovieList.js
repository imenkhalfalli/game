import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, onEditMovie, onDeleteMovie }) => {
  return (
    <div className="movie-list">
      <h2>Ma Collection de Films ({movies.length})</h2>
      
      {movies.length > 0 ? (
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onEdit={onEditMovie}
              onDelete={onDeleteMovie}
            />
          ))}
        </div>
      ) : (
        <div className="no-movies">
          Aucun film dans votre collection. Ajoutez-en un !
        </div>
      )}
    </div>
  );
};

export default MovieList;