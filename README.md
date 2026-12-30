# Ecoimagen Salud SAS — Flujograma Interactivo de Atención

Presentación web estática e interactiva de las **Rutas Integrales de Atención en Salud (RIAS)**, grupos de atención prioritaria, rutas de cáncer, servicios por sede y directorio oficial de **códigos CUPS (Resolución 2706 de 2025)** de **Ecoimagen Salud SAS**.

## Características principales

- **Apertura circular con logo y despliegue en viñetas:** pantalla inicial limpia centrada en el logo oficial; al hacer clic se despliegan las opciones en órbita y en **Modo Enfoque** se ocultan las demás ramas para mantener una presentación ordenada.
- **Expansión en grande interactiva:** cada ruta, grupo prioritario o categoría de estudios se abre en un escenario animado con:
  - Decisiones clínicas clicables (*Sí / No*, *Negativo / Positivo*).
  - Selector animado de los **6 cursos de vida** (Resolución 3280 de 2018).
  - **Semaforización interactiva** para Riesgo Cardiovascular y Riesgo Obstétrico.
  - **232 códigos CUPS** con descripción oficial consultable en un clic.
- **Filtro en vivo por sedes:** Caobos, Comuneros, Hemodinamia (Perfect Clinic) y Popular.
- **Adaptado a escritorio y móvil:** layout orbital panorámico en escritorio, cascada vertical táctil con *pinch-to-zoom* y modales *bottom-sheet* en celular.

## Stack tecnológico

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** (respetando `prefers-reduced-motion`)
- **Lucide React**

## Desarrollo local

```bash
npm install
npm run dev
```

Para probar en celular dentro de la misma red Wi-Fi:

```bash
npm run dev -- --host
```

## Build de producción (estático)

```bash
npm run typecheck
npm run build
npm run preview
```

Los archivos listos para publicación estática se generan en `dist/`.

