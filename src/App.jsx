import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import MovieList from "./components/MovieList";
import MovieDescription from "./components/MovieDescription";
import AddMovie from "./components/AddMovie";
import Navbar from "./components/Navbar";
import moviesData from "./movies";

function App() {
  const [movies, setMovies] = useState(moviesData);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<MovieList movies={movies} />}
        />
        <Route
          path="/movie/:id"
          element={<MovieDescription movies={movies} />}
        />
        <Route
          path="/add"
          element={<AddMovie movies={movies} setMovies={setMovies} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
