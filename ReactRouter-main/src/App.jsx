import { useState } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Movielist from "./Component/Movielist";
import Filter from "./Component/Filter";
import Addmovie from "./Component/Addmovie";
import Moviedescription from "./page/Moviedescription";

function App() {

  // State containing all movies
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Avengers Endgame",
      description:
        "After the devastating events of Infinity War, the Avengers assemble once more to undo the actions of Thanos.",
      posterURL:
        "https://m.media-amazon.com/images/I/81ExhpBEbHL.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
    },
    {
      id: 2,
      title: "The Dark Knight",
      description:
        "Batman faces the Joker, a criminal mastermind who plunges Gotham City into chaos.",
      posterURL:
        "https://images.moviesanywhere.com/bd47f9b7d090170d79b3085804075d41/c6140695-a35f-46e2-adb7-45ed829fc0c0.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    }
  ]);

  // Filter states
  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);

  // Function to add new movie
  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  return (

    <Routes>

      {/* HOME PAGE */}
      <Route
        path="/"
        element={
          <>
            <h1>Movie App</h1>

            <Filter
              setTitleFilter={setTitleFilter}
              setRateFilter={setRateFilter}
            />

            <Addmovie addMovie={addMovie} />

            <Movielist
              movies={movies}
              titleFilter={titleFilter}
              rateFilter={rateFilter}
            />
          </>
        }
      />

      {/* MOVIE DESCRIPTION PAGE */}
      <Route
        path="/movie/:id"
        element={<Moviedescription movies={movies} />}
      />

    </Routes>
  );
}

export default App;