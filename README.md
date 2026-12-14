# Proyecto Navideño 🎄

Landing page navideña moderna, elegante e interactiva con un árbol de Navidad 3D como elemento central.

## Tecnologías

- **React** + **Vite**
- **Tailwind CSS**
- **Three.js** mediante `@react-three/fiber` y `@react-three/drei`
- **Lucide React** para iconos

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en el navegador.

## Estructura

```
src/
├─ App.jsx
├─ i18n.js                  # Textos (ES / EN)
├─ index.css
├─ main.jsx
├─ hooks/useWebGL.js
└─ components/
    ├─ Header.jsx
    ├─ Scene.jsx
    ├─ ChristmasTree.jsx     # Árbol 3D con geometrías
    ├─ FallbackTree.jsx     # Versión SVG si no hay WebGL
    └─ Snow.jsx
```

## Personalización

- **Textos:** `src/i18n.js`
- **Colores del árbol:** constantes en `src/components/ChristmasTree.jsx`
- **Colores de la página:** `tailwind.config.js` y el gradiente en `src/index.css`
- **Enlace de donación:** en `src/App.jsx`
- **Música (opcional):** coloca un archivo en `public/music/villancico.mp3`

## Características

- Árbol 3D rotatorio con OrbitControls (límites de inclinación)
- Luces parpadeantes y partículas de nieve
- Soporte multiidioma (ES/EN)
- Fallback accesible si el navegador no soporta WebGL
- Diseño responsive y accesible
