/* ============================================================
   Perspectiva de Izquierda — Fuente de datos multimedia (Galería)
   ------------------------------------------------------------
   12 fotografías en orden cronológico + 2 videos de YouTube
   convertidos a URL de embed responsivo 16:9.
   Consumido por assets/main.js a través de `window.PI_GALLERY`.
   JavaScript vanilla, sin dependencias externas.
   ============================================================ */
(function (global) {
  "use strict";

  var GALLERY_ITEMS = [
    /* ---------- Fotografías (1 a 12) ---------- */
    {
      type: "image",
      src: "https://i.ibb.co/HTDjFQyc/angel-independencia1.jpg",
      alt: "Ángel de la Independencia, fotografía de portada del movimiento Perspectiva de Izquierda"
    },
    {
      type: "image",
      src: "https://i.ibb.co/0jXT156N/angel-independencia2.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (2)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/3yYp8y0T/angel-independencia3.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (3)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/mCrc3hnS/angel-independencia4.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (4)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/twmbWCvG/angel-independencia5.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (5)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/fYwF1X5W/angel-independencia6.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (6)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/DDk4Q0qf/angel-independencia7.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (7)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/4R6yjyMk/angel-independencia7.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (7b)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/ZzGXNV5K/angel-independencia8.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (8)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/MxsscM3F/angel-independencia8.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (8b)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/Y4M4xFS2/angel-independencia9.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (9)"
    },
    {
      type: "image",
      src: "https://i.ibb.co/ks2TRHJ0/angel-independencia10.jpg",
      alt: "Crónica fotográfica del movimiento en el Ángel de la Independencia (10)"
    },

    /* ---------- Videos (YouTube embed 16:9) ---------- */
    {
      type: "video",
      src: "https://www.youtube.com/embed/0G1yW47g1ks",
      title: "Video del movimiento Perspectiva de Izquierda (1)"
    },
    {
      type: "video",
      src: "https://www.youtube.com/embed/Cdrqe-MXtUs",
      title: "Video del movimiento Perspectiva de Izquierda (2)"
    }
  ];

  global.PI_GALLERY = GALLERY_ITEMS;
})(window);
