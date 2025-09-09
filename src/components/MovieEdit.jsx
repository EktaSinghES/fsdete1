import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function MovieEdit() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [genre, setGenre] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [rating, setRating] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8080/movies`).then((res) => {
      const movie = res.data.find((m) => m.id === parseInt(id));
      if (movie) {
        setTitle(movie.title);
        setDirector(movie.director);
        setGenre(movie.genre);
        setReleaseYear(movie.release_year);
        setRating(movie.rating);
      }
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:8080/movies/${id}`, {
      title,
      director,
      genre,
      release_year: releaseYear,
      rating,
    });
    navigate("/");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-700">Edit Movie</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border p-2 rounded" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="w-full border p-2 rounded" value={director} onChange={(e) => setDirector(e.target.value)} />
        <input className="w-full border p-2 rounded" value={genre} onChange={(e) => setGenre(e.target.value)} />
        <input type="number" className="w-full border p-2 rounded" value={releaseYear} onChange={(e) => setReleaseYear(e.target.value)} />
        <input type="number" step="0.1" min="0" max="10" className="w-full border p-2 rounded" value={rating} onChange={(e) => setRating(e.target.value)} />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Update Movie</button>
      </form>
    </div>
  );
}
