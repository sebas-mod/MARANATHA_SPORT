/* ============================================================
   MARANATHA SPORT · Lista de productos y fondo
   ------------------------------------------------------------
   ESTE ES EL ARCHIVO QUE TIENES QUE EDITAR PARA CAMBIAR
   NOMBRES, FOTOS, VIDEOS, TALLAS, UNIDADES Y FONDO.

   CÓMO PONER UNA FOTO O UN VIDEO:
   En "media" escribe una lista. La primera foto se ve en la
   tarjeta. En la ficha se ven todas con flechas.

     media: [
       { src: "https://ejemplo.com/foto.jpg" },                  // foto por URL
       { src: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },   // video de YouTube
       { src: "https://ejemplo.com/video.mp4" },                 // video .mp4
       { src: "img/mi-foto.jpg" }                                // foto en carpeta img
     ]

   CÓMO CAMBIAR UNA TALLA:
     { talla: 34, unidades: 2 }   -> talla 34, 2 unidades
     Forma corta (1 unidad): 34, 35, 36  o  sizes: [34, 35, 36]
     Si un talle no tiene stock, no lo pongas (o pon unidades: 0).
     En la tarjeta se ven solo los talles con stock.

   DESCRIPCIÓN Y PRECIOS (opcional, para productos con precio):
     desc: "Texto extra. Separa líneas con \n",
     prices: [
       { qty: "1x", price: "$16.000" },
       { qty: "3x", price: "$14.000 C/u" }
     ]

   CATEGORÍAS (campo "cat"):
     "adulto" | "ninos" | "ojotas" | "remeras" | "remeras-sports" | "shorts"

   Cada producto debe tener su propia foto o video en "media".
   ============================================================ */

/* ============================================================
   FONDO DE LA PORTADA (la imagen grande de arriba)
   Pega la URL de tu imagen:
     - "pc":    imagen ancha para computadora (ej: 1920 x 1080)
     - "movil": imagen vertical para Android (ej: 1080 x 1920)
   Si dejas una vacía, se usa la otra. Si las dos están vacías,
   queda el fondo gris de siempre.
   Ejemplo:
     window.FONDO = {
       pc: "https://ejemplo.com/fondo-pc.jpg",
       movil: "https://ejemplo.com/fondo-android.jpg"
     };
   ============================================================ */
window.FONDO = {
  pc: "https://cdn.zass.in/CKfxlNROZM.jpg",
  movil: "https://cdn.zass.in/CKfxlNROZM.jpg"
};

/* ============================================================
   WHATSAPP PARA COMPRAR
   Número con código de país, sin el signo + y sin espacios.
   Argentina: 549 + código de área + número.
   La burbuja verde de la página abre WhatsApp con el nombre
   del producto que estás mirando.
   ============================================================ */
window.WHATSAPP = "5491166695180";


window.PRODUCTOS = [
  {
    id: "dunk-negra-adulto",
    name: "DUNK NEGRA ADULTO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Adulto",
    media: [
      { src: "https://cdn.zass.in/1GArmB9HCS.mp4" }
    ],
    sizes: [
      { talla: 26, unidades: 1 },
      { talla: 27, unidades: 1 },
      { talla: 28, unidades: 1 },
      { talla: 29, unidades: 1 },
      { talla: 30, unidades: 1 },
      { talla: 31, unidades: 1 },
      { talla: 32, unidades: 1 },
      { talla: 33, unidades: 1 }
    ]
  },
  {
    id: "dunk-celeste-adulto",
    name: "DUNK CELESTE ADULTO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Adulto",
    media: [
      { src: "https://cdn.zass.in/LHRNaGUJ20.mp4" }
    ],
    sizes: [
      { talla: 26, unidades: 1 },
      { talla: 27, unidades: 1 },
      { talla: 28, unidades: 1 },
      { talla: 29, unidades: 1 },
      { talla: 30, unidades: 1 },
      { talla: 31, unidades: 1 },
      { talla: 32, unidades: 1 },
      { talla: 33, unidades: 1 }
    ]
  },
  {
    id: "nb-530-adulto",
    name: "NEW BALANCE 530 ADULTO",
    cat: "adulto",
    catLabel: 'Zapatillas BR · Adulto',
    tag: "Adulto",
    media: [
      // New Balance blanca y plateada
      { src: "https://cdn.zass.in/fcwQDcWLay.mp4" }
    ],
    sizes: [
      { talla: 26, unidades: 1 },
      { talla: 27, unidades: 1 },
      { talla: 28, unidades: 1 },
      { talla: 29, unidades: 1 },
      { talla: 30, unidades: 1 },
      { talla: 31, unidades: 1 },
      { talla: 32, unidades: 1 },
      { talla: 33, unidades: 1 }
    ]
  },
  {
    id: "dunk-navy-blanco",
    name: "NIKE DUNK LOW NAVY / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/jr2i4NlLcO.jpg" }
    ],
    sizes: [35]
  },
  {
    id: "dunk-blanco-celeste",
    name: "NIKE DUNK LOW BLANCO / CELESTE",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/3zwxHuGpeF.jpg" }
    ],
    sizes: [34]
  },
  {
    id: "jordan-1-travis-olive",
    name: "JORDAN 1 LOW TRAVIS OLIVE",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/0iF2HHQpjV.jpg" }
    ],
    sizes: [39]
  },
  {
    id: "dunk-rosa-beige",
    name: "NIKE DUNK LOW ROSA / BEIGE",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/RaUg0NUkb0.jpg" }
    ],
    sizes: [34]
  },
  {
    id: "dunk-blanco-gris",
    name: "NIKE DUNK LOW BLANCO / GRIS",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/jw5pT5W0gj.jpg" }
    ],
    sizes: [34]
  },
  {
    id: "dunk-sb-marron-rosa",
    name: "NIKE SB DUNK LOW MARRON / ROSA",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/2jaN9k6mv7.jpg" }
    ],
    sizes: [35, 36]
  },
  {
    id: "dunk-sb-negro-blanco",
    name: "NIKE SB DUNK LOW NEGRO / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/iEUcFKf9sI.jpg" }
    ],
    sizes: [34]
  },
  {
    id: "dunk-verde-negro",
    name: "NIKE DUNK LOW VERDE / NEGRO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/iPLgiV5zvK.jpg" }
    ],
    sizes: [35, 37]
  },
  {
    id: "dunk-sb-gris-blanco",
    name: "NIKE SB DUNK LOW GRIS / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/BhzsJWvYhP.jpg" }
    ],
    sizes: [34]
  },
  {
    id: "dunk-verde-blanco",
    name: "NIKE DUNK LOW VERDE / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/G3zPweYRYq.jpg" }
    ],
    sizes: [34, 35, 36]
  },
  {
    id: "dunk-sb-negro-rojo",
    name: "NIKE SB DUNK LOW NEGRO / ROJO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/3B8HIXEngZ.jpg" }
    ],
    sizes: [38, 39, 40, 41, 42]
  },
  {
    id: "dunk-taupe",
    name: "NIKE DUNK LOW TAUPE",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/Z7B2BIGQZL.jpg" }
    ],
    sizes: [34, 35, 36, 37, 38]
  },
  {
    id: "jordan-1-bred",
    name: "JORDAN 1 LOW NEGRO / ROJO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/kpjdyIFU5b.jpg" }
    ],
    sizes: [39, 42]
  },
  {
    id: "jordan-1-blanco-navy",
    name: "JORDAN 1 LOW BLANCO / NAVY",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/wRy78ULdsf.jpg" }
    ],
    sizes: [40, 42]
  },
  {
    id: "jordan-1-patent-blanco-negro",
    name: "JORDAN 1 LOW BLANCO / NEGRO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/5dlkGQ5VDy.jpg" }
    ],
    sizes: [41, 42]
  },
  {
    id: "air-force-1-blanco-clasico",
    name: "NIKE AIR FORCE 1 BLANCO CLASICO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/MwlibLjzG6.jpg" }
    ],
    sizes: [34, 35, 36, 37, 38]
  },
  {
    id: "jordan-1-panda",
    name: "JORDAN 1 LOW NEGRO / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/55DI1M0XFc.jpg" }
    ],
    sizes: [39, 41, 42, 43]
  },
  {
    id: "air-force-1-negro-cordon",
    name: "NIKE AIR FORCE 1 NEGRO CORDON",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/JG4Q5rHees.jpg" }
    ],
    sizes: [34]
  },
  {
    id: "air-force-1-negro-dorado",
    name: "NIKE AIR FORCE 1 NEGRO / DORADO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/Qci3veEEmV.jpg" }
    ],
    sizes: [35, 39]
  },
  {
    id: "air-force-1-blanco-hueso",
    name: "NIKE AIR FORCE 1 BLANCO HUESO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/pfinPXL3uL.jpg" }
    ],
    sizes: [34]
  },
  {
    id: "jordan-1-negro-turquesa",
    name: "JORDAN 1 NEGRO / TURQUESA",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/ZSqolljbwn.jpg" }
    ],
    sizes: [40, 42, 43]
  },
  {
    id: "air-force-1-blanco-negro",
    name: "NIKE AIR FORCE 1 BLANCO / NEGRO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/cBWnA0blTG.jpg" }
    ],
    sizes: [38, 39, 40, 41]
  },
  {
    id: "air-force-1-bordo",
    name: "NIKE AIR FORCE 1 BORDO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/VoiNI6VvhL.jpg" }
    ],
    sizes: [35]
  },
  {
    id: "air-force-1-gris-blanco",
    name: "NIKE AIR FORCE 1 GRIS / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/ItsnhsF5L4.jpg" }
    ],
    sizes: [39, 40, 41, 42, 43]
  },
  {
    id: "air-force-1-blanco-rosa",
    name: "NIKE AIR FORCE 1 BLANCO / ROSA",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/mPKn7Sd7ZZ.jpg" }
    ],
    sizes: [34, 36, 37, 38]
  },
  {
    id: "air-force-1-blanco-verde",
    name: "NIKE AIR FORCE 1 BLANCO / VERDE",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/nJrypaZDPR.jpg" }
    ],
    sizes: [41]
  },
  {
    id: "air-force-1-marron",
    name: "NIKE AIR FORCE 1 MARRON",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/qTrqZaYs8s.jpg" }
    ],
    sizes: [41]
  },
  {
    id: "air-max-plus-negro",
    name: "NIKE AIR MAX PLUS NEGRO / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/z2AZ9O9p8U.jpg" }
    ],
    sizes: [39, 40, 42]
  },
  {
    id: "air-alta-bx",
    name: "NIKE AIR ALTA BX BLANCO / GRIS",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/zbYqnAYpeB.jpg" }
    ],
    sizes: [34, 41]
  },
  {
    id: "jordan-4-blanco-crema",
    name: "JORDAN 4 BLANCO / CREMA",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/X1sSxY0uCS.jpg" }
    ],
    sizes: [35, 37]
  },
  {
    id: "jordan-4-military-black",
    name: "JORDAN 4 MILITARY BLACK",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/yBIiJDeqlj.jpg" }
    ],
    sizes: [39, 40]
  },
  {
    id: "jordan-4-blanco-total",
    name: "JORDAN 4 BLANCO TOTAL",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/jtO1Xyb6oV.mp4" }
    ],
    sizes: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: "jordan-4-negro",
    name: "JORDAN 4 NEGRO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/Mwwr3XLcYS.mp4" }
    ],
    sizes: [35, 36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: "jordan-1-crema-navy",
    name: "JORDAN 1 LOW CREMA / NAVY",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/GgmMP8QCzx.mp4" }
    ],
    sizes: [38, 39, 40, 41, 42, 43]
  },
  {
    id: "air-max-negro-blanco",
    name: "NIKE AIR MAX NEGRO / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/U2xdu0HVjG.mp4" }
    ],
    sizes: [34, 35]
  },
  {
    id: "air-force-1-crema",
    name: "NIKE AIR FORCE 1 CREMA",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/TdeRRPe52N.mp4" }
    ],
    sizes: [34, 35]
  },
  {
    id: "air-force-1-rojo-blanco",
    name: "NIKE AIR FORCE 1 ROJO / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/hflCRm0uva.mp4" }
    ],
    sizes: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: "dunk-gris-claro",
    name: "NIKE DUNK LOW GRIS CLARO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/fW7Dto4TjA.mp4" }
    ],
    sizes: [34]
  },
  {
    id: "dunk-gris-negro",
    name: "NIKE DUNK LOW GRIS / NEGRO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/WCGepzGZNI.mp4" }
    ],
    sizes: [34]
  },
  {
    id: "air-force-1-blanco",
    name: "NIKE AIR FORCE 1 BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/Aal1WMEvCL.mp4" }
    ],
    sizes: [34, 35]
  },
  {
    id: "air-force-1-negro",
    name: "NIKE AIR FORCE 1 NEGRO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/cFAqtSGDbh.mp4" }
    ],
    sizes: [35, 36]
  },
  {
    id: "dunk-grey-fog",
    name: "NIKE DUNK LOW GREY FOG",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/lVQ283iHag.mp4" }
    ],
    sizes: [34, 35, 39, 40, 41, 42]
  },
  {
    id: "dunk-taupe-metalico",
    name: "NIKE DUNK LOW TAUPE / METALICO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/a9bu2bUndN.mp4" }
    ],
    sizes: [34, 37, 39, 40]
  },
  {
    id: "dunk-cherry-rosa",
    name: "NIKE DUNK LOW CHERRY / ROSA",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/0V3u7b8mcA.mp4" }
    ],
    sizes: [35, 36]
  },
  {
    id: "dunk-marron-blanco",
    name: "NIKE DUNK LOW MARRON / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/LAPcuVd17L.mp4" }
    ],
    sizes: [34]
  },
  {
    id: "dunk-amarillo-blanco",
    name: "NIKE DUNK LOW AMARILLO / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/F971d96tMa.mp4" }
    ],
    sizes: [34, 35, 36, 37, 38, 39]
  },
  {
    id: "dunk-negro-blanco",
    name: "NIKE DUNK LOW NEGRO / BLANCO",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/wVV9Hpd7zP.mp4" }
    ],
    sizes: [34, 35, 36, 37, 38, 40, 41, 43]
  },
  {
    id: "air-force-1-negro-total",
    name: "NIKE AIR FORCE 1 NEGRO TOTAL",
    cat: "adulto",
    catLabel: "Zapatillas BR · Adulto",
    tag: "Disponible",
    media: [
      { src: "https://cdn.zass.in/9IyP2clWQV.mp4" }
    ],
    sizes: [34]
  },
  {
    id: "nino-air",
    name: "AIR NIÑO",
    cat: "ninos",
    catLabel: "Zapatillas BR · Niño",
    tag: "Niño",
    media: [
      // Air Jordan 1 negra y blanca
      { src: "https://cdn.zass.in/jgneMLLKwk.jpg" }
    ],
    sizes: [
      { talla: 28, unidades: 2 },
      { talla: 29, unidades: 2 },
      { talla: 30, unidades: 2 },
      { talla: 31, unidades: 2 },
      { talla: 32, unidades: 1 },
      { talla: 33, unidades: 1 }
    ]
  },

  {
    id: "nina-pink",
    name: "DUNK NIÑA",
    cat: "ninos",
    catLabel: "Zapatillas BR · Niña",
    tag: "Niña",
    media: [
      // Nike Dunk rosa y blanca
      { src: "https://cdn.zass.in/FUrLefL3Wc.jpg" }
    ],
    sizes: [
      { talla: 28, unidades: 2 },
      { talla: 29, unidades: 2 },
      { talla: 30, unidades: 2 },
      { talla: 31, unidades: 2 },
      { talla: 32, unidades: 1 },
      { talla: 33, unidades: 1 }
    ]
  },

  {
    id: "remera-diesel",
    name: "REMERA DIESEL",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/1BhZyDTNZv.jpg" },
      { src: "https://cdn.zass.in/b7wQvrXzLc.jpg" },
      { src: "https://cdn.zass.in/3YjnJWHw5b.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-calvin-klein",
    name: "REMERA CALVIN KLEIN",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/QDoSQuSQuI.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-louis-vuitton",
    name: "REMERA LOUIS VUITTON",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/qs9m9xTar5.jpg" },
      { src: "https://cdn.zass.in/FlcS1lBJfv.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-armani",
    name: "REMERA ARMANI",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/uEOpZ4ayVZ.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-balenciaga",
    name: "REMERA BALENCIAGA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/gqNwIHFKzd.jpg" },
      { src: "https://cdn.zass.in/Eapcc4YOKw.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-casablanca",
    name: "REMERA CASABLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/q1pMw6DM3J.jpg" },
      { src: "https://cdn.zass.in/mvayteUUsb.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-moncler",
    name: "REMERA MONCLER",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/zXBzW19S9v.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-negra",
    name: "REMERA ESSENTIALS NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/oqGKRSa5y4.jpg" },
      { src: "https://cdn.zass.in/XZRTdbq6OD.jpg" },
      { src: "https://cdn.zass.in/LaHyHzO8Jj.jpg" },
      { src: "https://cdn.zass.in/xjF1rutUAE.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-blanca",
    name: "REMERA ESSENTIALS BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/YZApaWiibq.jpg" },
      { src: "https://cdn.zass.in/jYgPuo66Vd.jpg" },
      { src: "https://cdn.zass.in/gixe9ZOlP2.jpg" },
      { src: "https://cdn.zass.in/97tk6PNLpj.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-gris",
    name: "REMERA ESSENTIALS GRIS",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/Rj3cJn8kwV.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-lakers-blanca",
    name: "REMERA ESSENTIALS LAKERS BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/010BLcfVB2.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-lakers-negra",
    name: "REMERA ESSENTIALS LAKERS NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/zUPWsT3Mec.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-white-sox-negra",
    name: "REMERA ESSENTIALS WHITE SOX NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/u3rQCLkCXP.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-white-sox-blanca",
    name: "REMERA ESSENTIALS WHITE SOX BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/ykLo8IKCzM.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-white-sox-gris",
    name: "REMERA ESSENTIALS WHITE SOX GRIS",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/8oihG0YZrv.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-celtics-negra",
    name: "REMERA ESSENTIALS CELTICS NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/VzVIr6QFRu.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-celtics-blanca",
    name: "REMERA ESSENTIALS CELTICS BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/bcTFEgyEWn.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-chicago-blanca",
    name: "REMERA ESSENTIALS CHICAGO BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/ZmgV8Rh5LL.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-chicago-negra",
    name: "REMERA ESSENTIALS CHICAGO NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/9Cp4GlCvaa.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-new-york-negra",
    name: "REMERA ESSENTIALS NEW YORK NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/2s5bKQb6b2.jpg" },
      { src: "https://cdn.zass.in/CYGrZhP6Og.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-new-york-blanca",
    name: "REMERA ESSENTIALS NEW YORK BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/FUezq1DlDH.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-spurs-blanca",
    name: "REMERA ESSENTIALS SPURS BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/tO5zyNZmZ0.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-spurs-gris",
    name: "REMERA ESSENTIALS SPURS GRIS",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/c46pmXWeLA.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-yankees-negra",
    name: "REMERA ESSENTIALS YANKEES NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/UooRymR5zm.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-yankees-blanca",
    name: "REMERA ESSENTIALS YANKEES BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/sHbZ60zxQO.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-chicago-script-blanca",
    name: "REMERA ESSENTIALS CHICAGO SCRIPT BLANCA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/eJmfD8g7BW.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-chicago-script-gris",
    name: "REMERA ESSENTIALS CHICAGO SCRIPT GRIS",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/DawqgCMV9m.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "remera-essentials-chicago-script-negra",
    name: "REMERA ESSENTIALS CHICAGO SCRIPT NEGRA",
    cat: "remeras",
    catLabel: "Remeras",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/TJvkykIEZ0.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "adilette-premium-negra",
    name: "ADILETTE CALIDAD SUPER PREMIUM NEGRA",
    cat: "ojotas",
    catLabel: "Ojotas / Sandalias",
    tag: "BAJAMOS LOS PRECIOS",
    desc: "SUPER LIVIANAS Y CÓMODAS 🔥🤯\nDEL 35 AL 44",
    prices: [
      { qty: "1x", price: "$16.000" },
      { qty: "3x", price: "$14.000 C/u" },
      { qty: "6x", price: "$13.000 C/u" },
      { qty: "12x", price: "$12.500 C/u" },
      { qty: "24x", price: "$11.500 C/u" },
      { qty: "50x", price: "$10.000 C/u" }
    ],
    media: [
      // Adidas Adilette negra: foto + videos
      { src: "https://cdn.zass.in/IUxGpaagLz.jpg" },
      { src: "https://cdn.zass.in/mpMLfkBG0d.mp4" },
      { src: "https://cdn.zass.in/WWqFCs0fbN.mp4" }
    ],
    sizes: [
      { talla: 35, unidades: 1 },
      { talla: 36, unidades: 1 },
      { talla: 37, unidades: 1 },
      { talla: 38, unidades: 1 },
      { talla: 39, unidades: 1 },
      { talla: 40, unidades: 1 },
      { talla: 41, unidades: 1 },
      { talla: 42, unidades: 1 },
      { talla: 43, unidades: 1 },
      { talla: 44, unidades: 1 }
    ]
  },
  {
    id: "adilette-premium-blanca",
    name: "ADILETTE CALIDAD SUPER PREMIUM BLANCA",
    cat: "ojotas",
    catLabel: "Ojotas / Sandalias",
    tag: "BAJAMOS LOS PRECIOS",
    desc: "SUPER LIVIANAS Y CÓMODAS 🔥🤯\nDEL 35 AL 44",
    prices: [
      { qty: "1x", price: "$16.000" },
      { qty: "3x", price: "$14.000 C/u" },
      { qty: "6x", price: "$13.000 C/u" },
      { qty: "12x", price: "$12.500 C/u" },
      { qty: "24x", price: "$11.500 C/u" },
      { qty: "50x", price: "$10.000 C/u" }
    ],
    media: [
      // Adidas Adilette blanca: 2 fotos
      { src: "https://cdn.zass.in/OTL4oJuOTj.jpg" },
      { src: "https://cdn.zass.in/X8SDpSENFo.jpg" }
    ],
    sizes: [
      { talla: 35, unidades: 1 },
      { talla: 36, unidades: 1 },
      { talla: 37, unidades: 1 },
      { talla: 38, unidades: 1 },
      { talla: 39, unidades: 1 },
      { talla: 40, unidades: 1 },
      { talla: 41, unidades: 1 },
      { talla: 42, unidades: 1 },
      { talla: 43, unidades: 1 },
      { talla: 44, unidades: 1 }
    ]
  },
  {
    id: "ojotas-lacoste",
    name: "OJOTAS LACOSTE",
    cat: "ojotas",
    catLabel: "Ojotas / Sandalias",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/dewCToRGTu.jpg" },
      { src: "https://cdn.zass.in/h0JKkDiS9H.jpg" },
      { src: "https://cdn.zass.in/gntN2VoLe3.jpg" }
    ],
    sizes: [
      { talla: 35, unidades: 1 },
      { talla: 36, unidades: 1 },
      { talla: 37, unidades: 1 },
      { talla: 38, unidades: 1 },
      { talla: 39, unidades: 1 },
      { talla: 40, unidades: 1 },
      { talla: 41, unidades: 1 },
      { talla: 42, unidades: 1 },
      { talla: 43, unidades: 1 },
      { talla: 44, unidades: 1 }
    ]
  },

  {
    id: "short-essentials-gris",
    name: "SHORT ESSENTIALS GRIS",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/IKAp4we3KH.jpg" },
      { src: "https://cdn.zass.in/jVmtROXmgD.jpg" },
      { src: "https://cdn.zass.in/xxuKSXmTBF.jpg" },
      { src: "https://cdn.zass.in/Y3nm8PPgDv.jpg" },
      { src: "https://cdn.zass.in/aluWoy4ZiY.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-essentials-beige",
    name: "SHORT ESSENTIALS BEIGE",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/lYkOFebbNz.jpg" },
      { src: "https://cdn.zass.in/qQPOK1Mwqp.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-jordan-negro-celeste",
    name: "SHORT JORDAN NEGRO CELESTE",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/Ng1HaUHBrR.jpg" },
      { src: "https://cdn.zass.in/OCKnrr6hgu.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-jordan-negro-blanco",
    name: "SHORT JORDAN NEGRO BLANCO",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/hOKwTS5R0P.jpg" },
      { src: "https://cdn.zass.in/GjEewwdo8P.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-nike-azul",
    name: "SHORT NIKE AZUL MARINO",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/cUjvHGWcQ9.jpg" },
      { src: "https://cdn.zass.in/e6cIyst8rc.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-usa",
    name: "SHORT NIKE USA AZUL",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/ciKY93dAmg.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-barcelona",
    name: "SHORT BARCELONA",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/OXXRqBvwuf.jpg" },
      { src: "https://cdn.zass.in/wJH1oeQMow.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-boca",
    name: "SHORT BOCA",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/fNVizOvXkH.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-arsenal",
    name: "SHORT ARSENAL",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/o1yRZbxd9K.jpg" },
      { src: "https://cdn.zass.in/rSFRRJqq3J.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-espana",
    name: "SHORT ESPAÑA",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/I4zFpVx3h8.jpg" },
      { src: "https://cdn.zass.in/n3aYScM4tB.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-francia",
    name: "SHORT FRANCIA",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/VNDiUt27My.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-mexico",
    name: "SHORT MÉXICO",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/pSznDmoKrL.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-alemania",
    name: "SHORT ALEMANIA",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/GkGdE32Doh.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "short-paises-bajos",
    name: "SHORT PAÍSES BAJOS",
    cat: "shorts",
    catLabel: "Shorts",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/MDG8U0KJl0.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-arsenal",
    name: "CAMISETA ARSENAL",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/lRKpExlfeK.jpg" },
      { src: "https://cdn.zass.in/cH6xQF5fQp.jpg" },
      { src: "https://cdn.zass.in/MntDXNaNzk.jpg" },
      { src: "https://cdn.zass.in/KFW2eGYNzh.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-manchester-united",
    name: "CAMISETA MANCHESTER UNITED",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/bvmhKlkUjB.jpg" },
      { src: "https://cdn.zass.in/fC0tMASAO9.jpg" },
      { src: "https://cdn.zass.in/MSmtUec0D1.jpg" },
      { src: "https://cdn.zass.in/ft2gu5cXGt.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-brasil",
    name: "CAMISETA BRASIL",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/N1xkMC1TGe.jpg" },
      { src: "https://cdn.zass.in/4QHopIHaUP.jpg" },
      { src: "https://cdn.zass.in/46t648GJEi.jpg" },
      { src: "https://cdn.zass.in/YPQDqOPNe4.jpg" },
      { src: "https://cdn.zass.in/rJOmWP2wqH.jpg" },
      { src: "https://cdn.zass.in/nPoeRzTulA.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-colombia",
    name: "CAMISETA COLOMBIA",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/7JaSvVN4VE.jpg" },
      { src: "https://cdn.zass.in/uaK7mZpfNQ.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-peru",
    name: "CAMISETA PERÚ",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/xkgVThmaPx.jpg" },
      { src: "https://cdn.zass.in/QFtxWeNaiR.jpg" },
      { src: "https://cdn.zass.in/qpJ4ohrpWW.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-mexico",
    name: "CAMISETA MÉXICO",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/YXScopNCep.jpg" },
      { src: "https://cdn.zass.in/gCpxXnxN1a.jpg" },
      { src: "https://cdn.zass.in/Gruo8txoPL.jpg" },
      { src: "https://cdn.zass.in/qRCNof9IPo.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-juventus",
    name: "CAMISETA JUVENTUS",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/2hvVoc6cYz.jpg" },
      { src: "https://cdn.zass.in/v6zqg8VuGE.jpg" },
      { src: "https://cdn.zass.in/ptbTgE6pIy.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-bayern",
    name: "CAMISETA BAYERN MÚNICH",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/WGilMqPUtf.jpg" },
      { src: "https://cdn.zass.in/8SyS2BbPM1.jpg" },
      { src: "https://cdn.zass.in/cjM4J8M94m.jpg" },
      { src: "https://cdn.zass.in/2dxTzFAmpv.jpg" },
      { src: "https://cdn.zass.in/mXHndUQBuN.jpg" },
      { src: "https://cdn.zass.in/RgmysDCNKo.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-boca",
    name: "CAMISETA BOCA",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/VEpkxQoGED.jpg" },
      { src: "https://cdn.zass.in/aaDQloQGtI.jpg" },
      { src: "https://cdn.zass.in/WDoQgjdIyA.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-real-madrid",
    name: "CAMISETA REAL MADRID",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/dhQbwa6qXz.jpg" },
      { src: "https://cdn.zass.in/WHMwRE6VwG.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-barcelona",
    name: "CAMISETA BARCELONA",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/k1q9vpuwSZ.jpg" },
      { src: "https://cdn.zass.in/Tqecl3bzyB.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-francia",
    name: "CAMISETA FRANCIA",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/WtoJh7G4v7.jpg" },
      { src: "https://cdn.zass.in/LmLLcliXNJ.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-paises-bajos",
    name: "CAMISETA PAÍSES BAJOS",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/bpMeDJAFY4.jpg" },
      { src: "https://cdn.zass.in/irVmNuED5j.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-espana",
    name: "CAMISETA ESPAÑA",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/cFC3HpbwwZ.jpg" },
      { src: "https://cdn.zass.in/7PgZWdnxFv.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-italia",
    name: "CAMISETA ITALIA",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/acJcPRMivI.jpg" },
      { src: "https://cdn.zass.in/TJrGyBrZmV.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-liverpool",
    name: "CAMISETA LIVERPOOL",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/KGX4upJt5T.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-nigeria",
    name: "CAMISETA NIGERIA",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/WHxPQYcgLK.jpg" },
      { src: "https://cdn.zass.in/CAPRM1uqLA.jpg" },
      { src: "https://cdn.zass.in/2KkpFZMfHm.jpg" },
      { src: "https://cdn.zass.in/yPSon6sRSR.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  },
  {
    id: "camiseta-portugal",
    name: "CAMISETA PORTUGAL",
    cat: "remeras-sports",
    catLabel: "Remeras Sports",
    tag: "Nueva",
    media: [
      { src: "https://cdn.zass.in/32pHNDd0NF.jpg" }
    ],
    sizes: [
      { talla: "S", unidades: 1 },
      { talla: "M", unidades: 1 },
      { talla: "L", unidades: 1 },
      { talla: "XL", unidades: 1 }
    ]
  }
];
