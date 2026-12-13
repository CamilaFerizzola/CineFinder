
import MovieCard from './MovieCard.jsx';

function MovieList({ peliculas }) {
  return (
    <section className="peliculas">
      {peliculas.map((pelicula) => (
        <MovieCard
          key={pelicula.id}
          pelicula={pelicula}
        />
      ))}
    </section>
  );
}

export default MovieList;
