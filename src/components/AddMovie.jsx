import { useState } from "react";

function AddMovie({ movies, setMovies }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");
  const [trailerURL, setTrailerURL] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();

    const newMovie = {
      id: movies.length + 1,
      title,
      description,
      posterURL,
      rating: Number(rating),
      trailerURL,
    };

    setMovies([...movies, newMovie]);

    // Clear form
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating("");
    setTrailerURL("");
  };

  return (
    <div className="container" style={{ maxWidth: "600px", marginTop: "30px" }}>
      <h2>Add New Movie</h2>

      <form onSubmit={handleAdd}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Poster URL</label>
          <input
            type="text"
            className="form-control"
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rating (1–5)</label>
          <input
            type="number"
            className="form-control"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Trailer Embed Link</label>
          <input
            type="text"
            className="form-control"
            value={trailerURL}
            onChange={(e) => setTrailerURL(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary w-100">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;
