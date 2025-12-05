import { useParams, Link } from "react-router-dom";
import "./MovieDescription.css";

function MovieDescription({ movies }) {
  const { id } = useParams();
  const movie = movies.find(m => m.id === Number(id));

  return (
    <div className="desc-container">
      <h1 className="desc-title">{movie.title}</h1>

      <p className="desc-text">{movie.description}</p>

      <iframe
        className="desc-video"
        src={movie.trailerURL}
        title={movie.title}
        allowFullScreen
      ></iframe>

      <Link to="/">
        <button className="back-btn">⬅ Back to Home</button>
      </Link>
    </div>
  );
}

export default MovieDescription;
