# DevJobs — Portal de Empleos (React + Express)

Proyecto práctico full-stack para búsqueda de empleos tecnológicos, organizado con un frontend SPA en **React 19 + Vite** y una API REST en **Node.js + Express 5 + Zod**.

> **Nota:** Proyecto personal de práctica enfocado en enrutamiento SPA, sincronización de filtros en URL, estado global con Zustand, validación de payloads con Zod y pruebas de integración con `node:test`.

## Estructura del proyecto

```text
├── frontend/   # SPA en React 19, Vite, React Router v7, Zustand y CSS Modules
├── backend/    # API REST en Express 5 con validación Zod y tests con node:test
└── README.md
```

## Funcionalidades principales

- **Frontend (`frontend/`):**
  - Búsqueda con debounce, filtros por tecnología, modalidad/ubicación y nivel de experiencia, y paginación sincronizada con `useSearchParams` (los filtros se conservan al recargar o compartir la URL).
  - Rutas dinámicas (`/jobs/:jobId`), rutas protegidas (`ProtectedRoute`) y carga diferida por página (`React.lazy` + `Suspense`).
  - Estado global de sesión mock y favoritos con **Zustand**.
  - Cancelación de peticiones en vuelo con `AbortController` y manejo de estados de carga y error.
- **Backend (`backend/`):**
  - Endpoints CRUD completos en `/api/jobs` (`GET`, `GET /:id`, `POST`, `PUT /:id`, `PATCH /:id`, `DELETE /:id`) y `/health`.
  - Validación de esquemas de entrada con **Zod** y CORS configurable mediante `FRONTEND_URL`.
  - Pruebas automatizadas de integración usando `node:test` y `node:assert`.

## Ejecutar localmente

### 1. Frontend
```bash
cd frontend
npm install
npm run dev
```

Por defecto consume la API pública de demostración (`https://jscamp-api.vercel.app/api`). Para conectarlo a tu backend local, crea `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:1234/api
```

### 2. Backend
```bash
cd backend
npm install
npm run dev
```

Ejecutar pruebas de la API:
```bash
cd backend
npm test
```

## Despliegue en Vercel (Frontend)

1. Importar este repositorio (`abnermc/Alpha-Info-jobs`) en [Vercel](https://vercel.com/new).
2. En **Settings → General → Root Directory**, configurar: `frontend`.
3. **Framework Preset:** `Vite` (`Build Command: npm run build`, `Output Directory: dist`).
4. `frontend/vercel.json` incluye los rewrites para React Router.
