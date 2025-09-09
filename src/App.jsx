import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieCreate from "./components/MovieCreate";
import MovieEdit from "./components/MovieEdit";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-indigo-600 text-white p-4 shadow-md">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-xl font-bold">🎬 Movies</Link>
            <Link to="/create" className="bg-white text-indigo-600 px-4 py-2 rounded shadow hover:bg-gray-200">
              + Add Movie
            </Link>
          </div>
        </nav>

        <div className="max-w-5xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<MovieList />} />
            <Route path="/create" element={<MovieCreate />} />
            <Route path="/edit/:id" element={<MovieEdit />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;