import MovieCard from "./Moviecard";

function Movielist({ movies, titleFilter, rateFilter }) {

  return (
    <div className="movie-list">

      {movies
        // Filter movies by title
        .filter((movie) =>
          movie.title.toLowerCase().includes(titleFilter.toLowerCase())
        )

        // Filter movies by rating
        .filter((movie) => movie.rating >= rateFilter)

        // Display filtered movies
        .map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}

    </div>
  );
}

export default Movielist;