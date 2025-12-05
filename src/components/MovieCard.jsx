import { Link } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img src={movie.posterURL} alt={movie.title} className="movie-img" />
      </Link>

      <h3 className="movie-title">{movie.title}</h3>
      <p className="movie-rating">⭐ {movie.rating}</p>
    </div>
  );
}

export default MovieCard;
