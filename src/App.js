import React, { useState, useEffect } from 'react';


import './App.css';
import SearchBar from './component/SearchBar';
import MovieForm from './component/MovieForm';
import MovieList from './component/MovieList';

function App() {
  const [movies, setMovies] = useState([]);
  const [editingMovie, setEditingMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Charger les films depuis le localStorage au démarrage
  useEffect(() => {
    const savedMovies = localStorage.getItem('movies');
    if (savedMovies) {
      setMovies(JSON.parse(savedMovies));
    }
  }, []);

  // Sauvegarder les films dans le localStorage
  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  // Ajouter un film
  const addMovie = (movie) => {
    const newMovie = {
      id: Date.now(),
      ...movie
    };
    setMovies([...movies, newMovie]);
  };

  // Modifier un film
  const updateMovie = (updatedMovie) => {
    setMovies(movies.map(movie => 
      movie.id === updatedMovie.id ? updatedMovie : movie
    ));
    setEditingMovie(null);
  };

  // Supprimer un film
  const deleteMovie = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce film ?')) {
      setMovies(movies.filter(movie => movie.id !== id));
    }
  };

  // Commencer l'édition
  const startEditing = (movie) => {
    setEditingMovie(movie);
  };

  // Annuler l'édition
  const cancelEditing = () => {
    setEditingMovie(null);
  };

  // Filtrer les films selon la recherche
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Movie Game</h1>
        <p>Gérez votre collection de films préférés</p>
      </header>

      <div className="container">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        
        <MovieForm
          onAddMovie={addMovie}
          onUpdateMovie={updateMovie}
          editingMovie={editingMovie}
          onCancelEdit={cancelEditing}
        />

        <MovieList
          movies={filteredMovies}
          onEditMovie={startEditing}
          onDeleteMovie={deleteMovie}
        />

        {filteredMovies.length === 0 && movies.length > 0 && (
          <div className="no-results">
            Aucun film trouvé pour "{searchTerm}"
          </div>
        )}

        {movies.length === 0 && (
          <div className="empty-state">
            <h3>Commencez par ajouter votre premier film ! 🎥</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;