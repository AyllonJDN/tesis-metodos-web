# Sustentación de tesis · Ecosistemas emprendedores y percepción de oportunidades

Página de sustentación (React + Vite + Tailwind + Framer Motion) de la tesis de Jesús Daniel Ayllón Napa, USIL, 2026.

```bash
npm install
npm run dev     # desarrollo
npm run build   # producción (dist/)
```

## Modo presentador

`P` lo activa o desactiva. Con el modo activo: `→` / `Espacio` / `PageDown` siguiente sección, `←` / `PageUp` anterior,
`T` pausa o reanuda el cronómetro y `Esc` sale. El guion de minutos por sección está en `src/data/research.ts` (`sections[].min`, ~14 min en total).

## Datos

- `src/data/research.ts`: textos, citas, cifras y estructura de la tesis.
- `src/data/results.ts`: puntajes por estudiante (n = 57) de la matriz de datos, usados en los diagramas de dispersión.
- `src/data/references.ts`: referencias bibliográficas.
