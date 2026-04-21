import { Link } from "react-router-dom";

function Moviecard({ movie }) {

  return (
    <Link to={`/movie/${movie.id}`}>

      {/* Movie card container */}
      <div className="movie-card">

        {/* Movie Poster */}
        <img src={movie.posterURL} alt={movie.title} />

        {/* Movie Title */}
        <h3>{movie.title}</h3>

        {/* Movie Rating */}
        <p>⭐ {movie.rating}</p>

      </div>

    </Link>
  );
}

export default Moviecard;