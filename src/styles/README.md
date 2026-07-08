# Sistema de estilos

Los CSS están separados por responsabilidad. Cada archivo contiene
estilos de **un solo concepto** (un componente, un patrón de layout,
o tokens de diseño).

## Estructura

```
src/styles/
├── index.css              ← Entry point. Importa todo en orden.
├── base/
│   ├── variables.css      ← Design tokens (colores, espacios, fuentes)
│   └── reset.css          ← Reset/normalize mínimo
├── layout/
│   ├── app.css            ← Contenedor principal, header, footer
│   └── grid.css           ← Grilla de 2 columnas + .col
└── components/
    ├── auth.css           ← Pantalla de login/registro, tabs
    ├── alert.css          ← Mensajes (.msg, .alerta, .error)
    ├── badge.css          ← Etiquetas de tipo (Personal/Trabajo/Casa)
    ├── button.css         ← Botón + variantes (primario, peligro, sizes)
    ├── card.css           ← Cajas blancas con sombra
    ├── form.css           ← Campos, labels, inputs, .ayuda
    └── list.css           ← Listas de contactos y de datos
```

## Orden de carga (importante)

`index.css` define el orden. NO lo cambies a menos que sepas por qué:

1. **variables.css** → las variables CSS deben existir antes que nada
2. **reset.css** → comportamiento base
3. **layout/*** → estructura
4. **components/*** → encima del layout

## Convención de selectores

- Una clase por archivo (cuando es posible)
- Sin selectores que apunten a clases de otro componente
- Si un componente necesita variantes, van en el mismo archivo
  (ej: `.dato-item.tipo-personal` vive en `badge.css` porque
  es la variante de color del badge)

## Cómo agregar un nuevo estilo

1. Si es un color/espacio nuevo → agrégalo a `base/variables.css`
2. Si es un componente nuevo → crea `components/<nombre>.css`
3. Si toca layout → agrégalo a `layout/*.css`
4. Importa el archivo en `index.css` en la sección correspondiente
