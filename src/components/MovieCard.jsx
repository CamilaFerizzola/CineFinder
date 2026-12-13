
function MovieCard({ pelicula }) {
  return (
    <article className="tarjeta">
      <img
        src={pelicula.imagen}
        alt={pelicula.titulo}
      />

      <div className="info">
        <h3>{pelicula.titulo}</h3>
        <p>{pelicula.genero}</p>
        <span>{pelicula.anio}</span>
      </div>
    </article>
  );
}

export default MovieCard;
