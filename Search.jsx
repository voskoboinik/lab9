function Search({ sq }) {
  return (
    <input
      className="search-input"
      placeholder="Введите название фильма..."
      onChange={(e) => sq(e.target.value)}
    />
  );
}

export default Search;
