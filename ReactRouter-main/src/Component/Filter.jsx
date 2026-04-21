function Filter({ setTitleFilter, setRateFilter }) {

  return (
    <div>

      {/* Search movie by title */}
      <input
        type="text"
        placeholder="Search movie"
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      {/* Filter movie by rating */}
      <input
        type="number"
        placeholder="Minimum rating"
        onChange={(e) => setRateFilter(e.target.value)}
      />

    </div>
  );
}

export default Filter;