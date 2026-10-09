/**
 * FUENTE ÚNICA DE VERDAD - Colores del proyecto
 * Estos colores se usan en:
 * - Plugins de Tailwind (build time)
 * - Variables CSS generadas automáticamente
 * - PHP/HTML para referencia
 */

import plugin from 'tailwindcss/plugin';

export const textBasic = {
  /*========================================================
    Color básicos para los texto
  ========================================================*/
  'black': '#1f2937',
  'white': '#ffffff',
}

export const bgPrimaries = {
  /*========================================================
    PRIMARY COLORS
  ========================================================*/
  'primary-dk': '#e3342f',
  'primary': '#f6993f',
  'primary-lt': '#ffed4a',
}

export const bgSecondaries = {
  /*========================================================
    SECONDARY COLORS
  ========================================================*/
  'secondary-dk': '#38c172',
  'secondary': '#4dc0b5',
  'secondary-lt': '#3490dc',
}

export const bgTertiaries = {
  /*==================================================
    TERTIARY COLORS
  ==================================================*/
  'tertiary-dk': '#6574cd',
  'tertiary': '#9561e2',
  'tertiary-lt': '#f66d9b',
}

export const bgBackground = {
  /*==================================================
    BACKGROUND COLORS
  ==================================================*/
  'background': '#f8fafc',
  'surface': '#f9f3ef',
  'outline': '#f66d9b',
}

export const bgMessages = {
  /*==================================================
    MESSAGE COLORS
  ==================================================*/
  'success': '#22c55e',
  'info': '#94a3b8',
  'error': '#ef4444',
}

export const bgColors = {
    ...bgPrimaries, ...bgSecondaries, ...bgTertiaries,
    ...bgBackground, ...bgMessages
}

/* Colores de botones/enlaces (btn-primary/secondary/tertiary, reposo/hover,
y el color de <a> nativos): ya NO viven acá — son variables CSS literales
en atoms/_buttons.css (bloque :root al principio del archivo), cada una
apuntando a var(--color-{rol}) de abajo. Así se edita un solo valor en un
solo lugar (sin tocar selectores) y además el editor muestra swatch/
autocompletado de color, algo que un objeto JS no da. */

export default plugin(
  /* Registra --color-{rol} en :root para los 15 roles de bgColors + white/
  black de textBasic. Sin esto, Tailwind v4 NO expone ninguna variable CSS
  reusable para colores que llegan vía theme.extend.colors de un plugin —
  cada rol solo existe como valor JS acá y como hex fijo horneado dentro de
  cada utility ya generada. Este addBase es la fuente única para que
  cualquier var(--color-{rol}) en otro archivo (ej. atoms/_buttons.css)
  tenga algo real que leer. */
  ({ addBase }) => {
    addBase({
      ':root': Object.fromEntries(
        Object.entries({ ...bgColors, ...textBasic }).map(([role, hex]) => [`--color-${role}`, hex])
      ),
    });
  },
  { theme: {
    extend: {
      colors: { ...bgColors, ...textBasic }
    }
  }}
)
