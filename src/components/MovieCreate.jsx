import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function MovieCreate() {
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [genre, setGenre] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [rating, setRating] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8080/movies", {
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
      <h2 className="text-2xl font-bold mb-4 text-gray-700">Add Movie</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border p-2 rounded" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input className="w-full border p-2 rounded" placeholder="Director" value={director} onChange={(e) => setDirector(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
        <input type="number" className="w-full border p-2 rounded" placeholder="Release Year" value={releaseYear} onChange={(e) => setReleaseYear(e.target.value)} />
        <input type="number" step="0.1" min="0" max="10" className="w-full border p-2 rounded" placeholder="Rating (0-10)" value={rating} onChange={(e) => setRating(e.target.value)} />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Add Movie</button>
      </form>
    </div>
  );
}
