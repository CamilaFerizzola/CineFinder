
export async function obtenerPeliculas() {
  const respuesta = await fetch('/movies.json');

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar las películas');
  }

  const datos = await respuesta.json();

  return datos;
}
