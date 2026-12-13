
import { useEffect, useState } from 'react';
import './App.css';
import MovieList from './components/MovieList';
import { obtenerPeliculas } from './services/movieService';

function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [genero, setGenero] = useState('Todos');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  
useEffect(() => {
  async function cargarPeliculas() {
    try {
      setCargando(true);
      setError('');

      const datos = await obtenerPeliculas();

      setPeliculas(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  cargarPeliculas();
}, []);


  const generos = ['Todos', ...new Set(peliculas.map(p => p.genero))];

  const peliculasFiltradas = peliculas.filter(pelicula => {
    const coincideNombre = pelicula.titulo
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideGenero =
      genero === 'Todos' || pelicula.genero === genero;

    return coincideNombre && coincideGenero;
  });

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">
  <span>C</span>ineFinder
</h1>
        <p>Encuentra tu próxima película favorita</p>
      </header>

      <main className="contenedor">
        <h2>Explora películas</h2>

        <div className="filtros">
          <input
            type="text"
            placeholder="Buscar película..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />

          <select
            value={genero}
            onChange={e => setGenero(e.target.value)}
          >
            {generos.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {cargando && <p className="mensaje">Cargando películas...</p>}

        {error && <p className="mensaje error">{error}</p>}

        {!cargando && !error && peliculasFiltradas.length === 0 && (
          <p className="mensaje">No se encontraron películas.</p>
        )}

        {!cargando && !error && (
  <MovieList peliculas={peliculasFiltradas} />
)}
      </main>

      <footer>
        <p>© 2026 CineFinder - Tu mundo de películas</p>
      </footer>
    </div>
  );
}

export default App;
