import { useParams, useNavigate } from "react-router-dom";

function Moviedescription({ movies }) {

  // Get movie id from URL
  const { id } = useParams();

  // Hook for navigation
  const navigate = useNavigate();

  // Find the movie that matches the id
  const movie = movies.find((m) => m.id === Number(id));

  return (
    <div style={{ textAlign: "center" }}>

      {/* Movie Title */}
      <h1>{movie.title}</h1>

      {/* Movie Description */}
      <p>{movie.description}</p>

      {/* Embedded YouTube Trailer */}
      <iframe
        width="700"
        height="400"
        src={movie.trailer}
        title="Movie Trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>

      <br /><br />

      {/* Button to go back to homepage */}
      <button onClick={() => navigate("/")}>
        Back to Home
      </button>

    </div>
  );
}

export default Moviedescription;