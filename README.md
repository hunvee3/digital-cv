# Eduardo Nicolás Quintana — Digital CV

Sitio personal bilingüe (ES/EN) con experiencia, casos de estudio, publicaciones y contacto.

## Desarrollo

```bash
npm install
npm run dev
```

## Ramas

- `feature/*`: cambios en curso
- `develop`: release candidate
- `main`: producción

El flujo es `feature/*` → `develop` → `main`. Un merge a `main` crea el siguiente tag (`v1.0.0`, `v1.0.1`, …), publica un GitHub Release y despliega el sitio.

## Build para GitHub Pages

```bash
npm run build:pages
```

El sitio se publica en `https://hunvee3.github.io/digital-cv/`.
