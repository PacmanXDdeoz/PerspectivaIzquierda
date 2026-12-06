/* ============================================================
   Perspectiva de Izquierda — Fuente de datos multimedia (Galería)
   ------------------------------------------------------------
   12 fotografías de la jornada cultural y movilización
   conmemorativa de la Revolución Mexicana en el Ángel de la
   Independencia (solo imágenes ImgBB). La primera entrada es
   la fotografía de portada de la sección.
   Consumido por assets/main.js a través de `window.PI_GALLERY`.
   JavaScript vanilla, sin dependencias externas.
   ============================================================ */
(function (global) {
  "use strict";

  var GALLERY_ITEMS = [
    /* ---------- Fotografías (1 a 12) ---------- */
    {
      /* Portada: coincide con .gal-featured__img de index.html */
      type: "image",
      src: "https://i.ibb.co/Y4M4xFS2/angel-independencia9.jpg",
      alt: "Integrantes del Carnaval Villa Zapata con su estandarte ante el pedestal del Ángel de la Independencia",
      caption: "Portada · El contingente despliega su estandarte ante el Ángel de la Independencia, en el marco de la conmemoración de la Revolución Mexicana."
    },
    {
      type: "image",
      src: "https://i.ibb.co/HTDjFQyc/angel-independencia1.jpg",
      alt: "Asistente con sombrero charro sobre los escalones del Ángel de la Independencia durante la jornada conmemorativa",
      caption: "Sobre los escalones del Ángel, los asistentes se preparan para el desfile conmemorativo de la Revolución Mexicana."
    },
    {
      type: "image",
      src: "https://i.ibb.co/0jXT156N/angel-independencia2.jpg",
      alt: "Grupo de asistentes con maquillaje de catrina y sombreros posa frente al Ángel de la Independencia",
      caption: "Retrato del contingente con la columna del Ángel y el skyline de la Reforma al fondo."
    },
    {
      type: "image",
      src: "https://i.ibb.co/3yYp8y0T/angel-independencia3.jpg",
      alt: "Integrantes con trajes tradicionales y pintura de catrina posan ante el monumento al Ángel de la Independencia",
      caption: "Arte e identidad del movimiento: trajes y pintura de catrina antes de partir hacia el Zócalo."
    },
    {
      type: "image",
      src: "https://i.ibb.co/mCrc3hnS/angel-independencia4.jpg",
      alt: "Asistentes del Carnaval Villa Zapata se agrupan frente al Ángel de la Independencia para la foto",
      caption: "El bloque conmemorativo se organiza a los pies del Ángel antes del desfile por la Reforma."
    },
    {
      type: "image",
      src: "https://i.ibb.co/twmbWCvG/angel-independencia5.jpg",
      alt: "Integrantes con sombreros y maquillaje de catrina junto al Ángel de la Independencia",
      caption: "Familias y integrantes del movimiento suman su presencia a la memoria viva de la Revolución."
    },
    {
      type: "image",
      src: "https://i.ibb.co/fYwF1X5W/angel-independencia6.jpg",
      alt: "Integrantes exhiben el estandarte de una colectiva de izquierda con el lema «Por siempre… ¡hasta la victoria!» junto a un niño con traje de escaramuza",
      caption: "Colectivas de izquierda se suman a la jornada con su estandarte y el lema «Por siempre… ¡hasta la victoria!»."
    },
    {
      type: "image",
      src: "https://i.ibb.co/DDk4Q0qf/angel-independencia7.jpg",
      alt: "El estandarte del Carnaval Villa Zapata 2026 se despliega entre los asistentes sobre los escalones del Ángel",
      caption: "Carnaval Villa Zapata 2026 · Recorrido oficial en la Ciudad de México, sobre los escalones del Ángel."
    },
    {
      type: "image",
      src: "https://i.ibb.co/4R6yjyMk/angel-independencia7.jpg",
      alt: "El Ángel de la Independencia con el estandarte del Carnaval Villa Zapata a sus pies y asistentes en los escalones",
      caption: "El monumento al Ángel preside la concentración del contingente conmemorativo."
    },
    {
      type: "image",
      src: "https://i.ibb.co/ZzGXNV5K/angel-independencia8.jpg",
      alt: "Columna y pedestal del Ángel de la Independencia con el estandarte del Carnaval Villa Zapata y asistentes",
      caption: "Memoria y movilización: el estandarte del contingente ante el pedestal del Ángel de la Independencia."
    },
    {
      type: "image",
      src: "https://i.ibb.co/MxsscM3F/angel-independencia8.jpg",
      alt: "Asistentes junto al estandarte del Carnaval Villa Zapata ante el pedestal del Ángel de la Independencia",
      caption: "La jornada conmemorativa de la Revolución Mexicana se concentra a los pies del monumento."
    },
    {
      type: "image",
      src: "https://i.ibb.co/ks2TRHJ0/angel-independencia10.jpg",
      alt: "Un asistente cruza los escalones del Ángel junto al estandarte del Carnaval Villa Zapata 2026",
      caption: "Última parada del contingente en el Ángel antes de desfilar por tierra, libertad y justicia."
    }
  ];

  global.PI_GALLERY = GALLERY_ITEMS;
})(window);
