import { useState } from "react";

function Addmovie({ addMovie }) {

  /*
  useState hook to store the values entered in the form inputs.
  Each property represents a movie attribute.
  */
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailer: ""
  });

  /*
  This function runs whenever the user types in any input field.
  It updates the movie state dynamically.
  */
  const handleChange = (e) => {

    // name refers to the input name attribute
    const { name, value } = e.target;

    setMovie({
      ...movie,
      [name]: value
    });
  };

  /*
  This function runs when the user clicks the "Add Movie" button.
  It sends the movie object to the parent component (App.jsx).
  */
  const handleSubmit = () => {

    // Check if important fields are filled
    if (!movie.title || !movie.posterURL) {
      alert("Please fill in at least the title and poster URL");
      return;
    }

    // Send movie to App.jsx
    addMovie(movie);

    // Clear form after adding movie
    setMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: "",
      trailer: ""
    });
  };

  return (
    <div className="add-movie">

      <h2>Add New Movie</h2>

      {/* Movie Title */}
      <input
        type="text"
        name="title"
        placeholder="Movie Title"
        value={movie.title}
        onChange={handleChange}
      />

      {/* Movie Description */}
      <input
        type="text"
        name="description"
        placeholder="Movie Description"
        value={movie.description}
        onChange={handleChange}
      />

      {/* Poster URL */}
      <input
        type="text"
        name="posterURL"
        placeholder="Poster Image URL"
        value={movie.posterURL}
        onChange={handleChange}
      />

      {/* Movie Rating */}
      <input
        type="number"
        name="rating"
        placeholder="Rating (1 - 5)"
        value={movie.rating}
        onChange={handleChange}
      />

      {/* YouTube Trailer Link */}
      <input
        type="text"
        name="trailer"
        placeholder="YouTube Embed Trailer Link"
        value={movie.trailer}
        onChange={handleChange}
      />

      {/* Button to add movie */}
      <button onClick={handleSubmit}>
        Add Movie
      </button>

    </div>
  );
}

export default Addmovie;