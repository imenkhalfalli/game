import React, { useState, useEffect } from 'react';

const MovieForm = ({ onAddMovie, onUpdateMovie, editingMovie, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    year: '',
    rating: '',
    description: '',
    imageUrl: '' // NOUVEAU CHAMP
  });

  useEffect(() => {
    if (editingMovie) {
      setFormData(editingMovie);
    } else {
      setFormData({
        title: '',
        genre: '',
        year: '',
        rating: '',
        description: '',
        imageUrl: '' // NOUVEAU CHAMP
      });
    }
  }, [editingMovie]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.genre) {
      alert('Le titre et le genre sont obligatoires !');
      return;
    }

    // URL d'image par défaut si non fournie
    const movieData = {
      ...formData,
      imageUrl: formData.imageUrl || `https://placehold.co/300x400?text=Game+Poster?text=${encodeURIComponent(formData.title)}`
    };

    if (editingMovie) {
      onUpdateMovie(movieData);
    } else {
      onAddMovie(movieData);
      setFormData({
        title: '',
        genre: '',
        year: '',
        rating: '',
        description: '',
        imageUrl: ''
      });
    }
  };

  return (
    <div className="movie-form">
      <h2>{editingMovie ? 'Modifier le Film' : 'Ajouter un Nouveau Game'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Titre *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Titre du film"
              required
            />
          </div>

          <div className="form-group">
            <label>Genre *</label>
            <select
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              required
            >
              <option value="">Sélectionnez un genre</option>
              <option value="Action">Action</option>
              <option value="Comédie">Comédie</option>
              <option value="Drame">Drame</option>
              <option value="Science-Fiction">Science-Fiction</option>
              <option value="Horreur">Horreur</option>
              <option value="Romance">Romance</option>
              <option value="Animation">Animation</option>
              <option value="Documentaire">Documentaire</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Année</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="2024"
              min="1900"
              max="2030"
            />
          </div>

          <div className="form-group">
            <label>Note (/10)</label>
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              placeholder="8.5"
              min="0"
              max="10"
              step="0.1"
            />
          </div>
        </div>

        {/* NOUVEAU CHAMP IMAGE */}
        <div className="form-group">
          <label>URL de l'image</label>
          <input
            type="url"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="https://exemple.com/image.jpg"
          />
          <small className="help-text">
            Laissez vide pour une image par défaut
          </small>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description du game..."
            rows="3"
          />
        </div>

        <div className="form-actions">
          {editingMovie ? (
            <>
              <button type="submit" className="btn btn-primary">
                 Modifier le Film
              </button>
              <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
                Annuler
              </button>
            </>
          ) : (
            <button type="submit" className="btn btn-primary">
               Ajouter le game
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MovieForm;