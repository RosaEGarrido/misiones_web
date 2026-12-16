# CineApp

Minicatálogo de películas hecho con Next.js 16 (App Router) para el Boss Final (M6) de Web Development I.

## Tecnologías

- Next.js 16 con App Router
- React 19
- TypeScript
- Tailwind CSS v4

## Cómo arrancarlo

```
npm install
npm run dev
```

Abre http://localhost:3000.

## Estructura

- `src/app/`: rutas. Layout raíz, layout anidado en `peliculas/`, ruta dinámica `peliculas/[id]`, `not-found.tsx` y `peliculas/error.tsx`.
- `src/app/api/peliculas/`: Route Handlers (la API propia).
- `src/components/Buscador.tsx`: único Client Component de la app (estado, `useEffect` e input). Consume `/api/peliculas`.
- `src/data/peliculas.ts`: datos en memoria (guardados en `globalThis`, como indica el temario).

## API

| Método | Ruta | Respuesta |
| --- | --- | --- |
| GET | `/api/peliculas` | 200, lista de películas |
| POST | `/api/peliculas` | 201 con la película creada, 400 si falta `titulo` |
| GET | `/api/peliculas/[id]` | 200 con la película, 404 si no existe |

## Server y Client Components

Todo es Server Component salvo `Buscador.tsx` y `error.tsx`. `Buscador` necesita `useState`, `useEffect` y un input; `error.tsx` debe ser siempre Client Component.

## Uso de IA

He hecho la práctica a mano, usando un asistente de chat (Claude) como consultor. No he usado un agente de código: el asistente no ha tocado mis ficheros, y el código lo he escrito, probado y subido yo.

**Qué le pedí:** un plan de carpetas y pasos, la diferencia entre `id` y `slug`, esquemas de cada paso y la explicación de por qué el array de datos va en `globalThis`.

**Dónde hubo que corregir y cómo lo detecté:**
- Dejé `lang="en"` en el layout raíz; lo vi al revisar el código.
- Creé las carpetas dinámicas como `id` en vez de `[id]`; lo detecté al comparar con la sección 4 del temario.
- Dejé en `peliculas/page.tsx` el listado antiguo en vez de `<Buscador />`.

**Decisiones propias:**
- Tema: un catálogo de películas llamado CineApp, con los datos que elegí yo.
- Ruta dinámica con `[id]` en lugar de `[slug]`, con el `id` guardado como string para compararlo directamente con `params`.
- Datos en un array local en vez de una API externa o una base de datos, porque la rúbrica pide un Route Handler propio, no una fuente externa.
- Un único Client Component (`Buscador`) para que la frontera servidor/cliente sea clara, y que sea el que consume mi API.
- `POST` con `titulo` obligatorio (400 si falta) y `anio` y `director` opcionales.
- Estilo sencillo solo con clases de Tailwind, sin tocar `globals.css`.