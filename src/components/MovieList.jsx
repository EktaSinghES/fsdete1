import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/movies").then((res) => setMovies(res.data));
  }, []);

  const deleteMovie = async (id) => {
    await axios.delete(`http://localhost:8080/movies/${id}`);
    setMovies(movies.filter((m) => m.id !== id));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Movie List</h2>
      {movies.length === 0 ? (
        <p className="text-gray-500">No movies available. Add one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {movies.map((m) => (
            <div key={m.id} className="p-5 bg-white shadow rounded-xl flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold text-indigo-600">{m.title}</h3>
                <p className="text-gray-600"><b>Director:</b> {m.director}</p>
                <p className="text-gray-600"><b>Genre:</b> {m.genre}</p>
                <p className="text-gray-600"><b>Year:</b> {m.release_year}</p>
                <p className="text-gray-600"><b>Rating:</b> ⭐ {m.rating}</p>
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <Link to={`/edit/${m.id}`} className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500">
                  Edit
                </Link>
                <button onClick={() => deleteMovie(m.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
