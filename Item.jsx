function Item({ x, ss }) {
  return (
    <div className="movie-card" onClick={() => ss(x)}>
      <img src={x.Poster} alt={x.Title} />
      <div>{x.Title}</div>
      <div>{x.Year}</div>
    </div>
  );
}

export default Item;
