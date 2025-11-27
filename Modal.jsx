function Modal({ s, ss }) {
  return (
    <div className="modal-overlay" onClick={() => ss(null)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={s.Poster} alt={s.Title} />
        <h3>{s.Title}</h3>
        <p>{s.Year}</p>
        <p>ID: {s.imdbID}</p>
      </div>
    </div>
  );
}

export default Modal;
