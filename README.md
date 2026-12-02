# DevJobs — Portal de Empleos (React + Vite + Express)

Proyecto práctico full-stack desarrollado progresivamente desde JavaScript vanilla hasta una SPA en **React 19** con **Vite**, **React Router v7**, **Zustand**, **CSS Modules** y una API REST en **Node.js + Express + Zod**.

## Estructura del repositorio

- **`3-Router-and-zustand/`** *(App principal lista para desplegar)* — SPA en React 19 + Vite:
  - Enrutamiento con **React Router v7** (rutas dinámicas `/jobs/:jobId` y rutas protegidas con `ProtectedRoute`).
  - Code splitting por página con `React.lazy` y `Suspense`.
  - Gestión de estado global con **Zustand** (`authStore`, `favoritesStore`) y Context API.
  - Custom hook `useFilters` con sincronización bidireccional de búsqueda, filtros y paginación en `useSearchParams` (URL) y `localStorage`.
  - Consumo asíncrono de API REST con `Fetch API`, estados de carga/error y estilos con **CSS Modules**.
  - Incluye `vercel.json` con rewrites para SPA.
- **`4-Express/`** — API REST en Node.js y Express 5 con validación de esquemas usando **Zod**, CORS y pruebas básicas.
- **`1-Basics/`** y **`2-React-vite-jscamp/`** — Etapas iniciales (HTML/CSS/JS vanilla y primera migración a React + Vite).

## Ejecutar localmente (Frontend React)

```bash
cd 3-Router-and-zustand
npm install
npm run dev
```

Build de producción:

```bash
cd 3-Router-and-zustand
npm run build
npm run preview
```

## Despliegue en Vercel (Frontend)

1. Importar este repositorio (`abnermc/Alpha-Info-jobs`) en [Vercel](https://vercel.com/new).
2. Configurar **Root Directory:** `3-Router-and-zustand`.
3. **Framework Preset:** `Vite` (`Build Command: npm run build`, `Output Directory: dist`).
4. Desplegar (el archivo `3-Router-and-zustand/vercel.json` ya gestiona los rewrites de React Router).
