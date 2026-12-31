# DevJobs

DevJobs es una bolsa de trabajo para desarrolladores. Permite buscar ofertas por texto, filtrar resultados, consultar el detalle de cada empleo y guardar favoritos. También incluye páginas de inicio, registro, inicio de sesión y perfil.

La interfaz está construida con React 19 y Vite. La navegación usa React Router y el estado de favoritos se gestiona con Zustand.

## Requisitos

- Node.js y npm
- Un servicio de empleos disponible en `http://localhost:1234`

La aplicación consulta `GET /jobs` con parámetros de búsqueda, filtros y paginación, y `GET /jobs/:id` para el detalle de una oferta. El backend debe devolver los datos de las ofertas con los campos que consume la interfaz.

## Desarrollo

```sh
npm install
npm run dev
```

## Comprobaciones

```sh
npm run lint
npm run build
```
