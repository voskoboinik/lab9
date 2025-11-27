import Item from "./Item";

function Movies({ m, ss }) {
  return (
    <div className="movies-grid">
      {m.map(x => (
        <Item key={x.imdbID} x={x} ss={ss} />
      ))}
    </div>
  );
}

export default Movies;
