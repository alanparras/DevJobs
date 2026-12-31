# DevJobs

DevJobs es una bolsa de trabajo para desarrolladores. Permite buscar ofertas, filtrar resultados, consultar el detalle de cada empleo y guardar favoritos. También incluye vistas de inicio de sesión, registro y perfil.

El frontend está construido con React 19 y Vite. La navegación usa React Router y el estado de favoritos se gestiona con Zustand.

## Arquitectura actual

- El frontend se ejecuta localmente con Vite.
- La API es un servicio Express independiente, desplegado en Vercel: <https://devjobs-murex-rho.vercel.app>.
- La API usa actualmente un archivo JSON estático; todavía no hay una base de datos.
- La API de Vercel tiene Deployment Protection. Las solicitudes sin autorización pueden ser redirigidas al inicio de sesión de Vercel.

### Consultas y filtros

La API devuelve las ofertas en `GET /jobs` y el detalle en `GET /jobs/:id`. La API admite filtros `text`, `title`, `level` y `technology`, además de paginación con `limit` y `offset`. El frontend también envía `type` para el filtro de ubicación, pero la API actual no implementa ese filtro.

## Requisitos

- Node.js y npm
- Para el frontend: una API de empleos disponible en `http://localhost:1234`, según la configuración actual del código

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
