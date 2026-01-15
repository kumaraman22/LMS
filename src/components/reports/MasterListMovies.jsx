import React, { useState, useEffect } from 'react';
import { booksApi } from '../../api/booksApi';

const MasterListMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await booksApi.getAll();
        setMovies(data.filter(movie => movie.type === 'movie'));
      } catch (err) {
        setError('Failed to load movies');
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page"><div className="error">{error}</div></div>;

  return (
    <div className="page">
      <h2>Master List of Movies</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Serial No</th>
            <th>Name of Movie</th>
            <th>Author</th>
            <th>Category</th>
            <th>Status</th>
            <th>Cost</th>
            <th>Procurement Date</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => (
            <tr key={movie.serialNo}>
              <td>{movie.serialNo}</td>
              <td>{movie.name}</td>
              <td>{movie.author}</td>
              <td>{movie.category}</td>
              <td>{movie.status}</td>
              <td>₹{movie.cost}</td>
              <td>{movie.procurementDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MasterListMovies;
