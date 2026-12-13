/* CONFIGURACION - aqui se edita todo: textos, fotos, fecha y mensajes */

/* =====================================================================
   ✏️  EDITA AQUÍ  ✏️
   - Cambia los textos de cada sección como quieras.
   - Pon las fotos en fotos/<carpeta>/1.jpg, 2.jpg, 3.jpg...
     (también sirven .jpeg, .png o .webp)
   - "fotos" = cuántas fotos tiene esa sección.
   - "pies" = texto debajo de cada foto (opcional, en el mismo orden).
   ===================================================================== */
const SECCIONES = [
  {
    carpeta: 'primera-salida',
    titulo: 'Nuestra primera salida',
    fecha: '',                    // ej: '24/05/2026'
    texto: 'La primera vez que nos vimos en persona. Los nervios, las risas y esa sensación de que esto iba para algo bonito.',
    fotos: 4,
    pies: []
  },
  {
    carpeta: 'segunda-salida',
    titulo: 'La segunda salida',
    fecha: '',
    texto: 'Ya no eran nervios, eran ganas de volver a verte. Aquí empezó a sentirse fácil estar contigo.',
    fotos: 4,
    pies: []
  },
  {
    carpeta: 'tercera-salida',
    titulo: 'La tercera salida',
    fecha: '',
    texto: 'A la tercera ya teníamos nuestros propios chistes. De esas salidas que uno no quiere que se acaben.',
    fotos: 4,
    pies: []
  },
  {
    carpeta: 'entrenamiento',
    titulo: 'El día de entrenamiento',
    fecha: '',
    texto: 'El día que entrenamos juntos. Entre el cansancio y las risas, terminó siendo uno de mis días favoritos.',
    fotos: 4,
    pies: []
  },
  {
    carpeta: 'jueves',
    titulo: 'El jueves que me enamoré de ti',
    fecha: '',
    texto: 'Ese jueves fue distinto. No sé exactamente en qué momento pasó, pero ese día me enamoré de ti.',
    fotos: 4,
    pies: [],
    destacado: '✦ El día que me enamoré de ti'
  },
  {
    carpeta: 'sofa',
    titulo: 'El evento del sofá',
    fecha: '',
    texto: 'El famoso evento del sofá. No hace falta decir más: tú y yo sabemos.',
    fotos: 4,
    pies: []
  }
];

const FECHA_CLAVE = { d: 13, m: 5, a: 2026 };   // 13 de mayo de 2026

// Colores de las flores del ramo (azul, celeste, lila, blanco, rosa, amarillo, rojo)
const COLORES_RAMO = ['azul', 'celeste', 'lila', 'blanco', 'rosa', 'amarillo', 'rojo', 'azul', 'celeste'];

// Mensajes que se escriben solos debajo del ramo
const MENSAJES_RAMO = [
  'Feliz cumpleaños, Joselyn.',
  'Cada flor de este ramo es un momento contigo.',
  'Desde el 13 de mayo, todo es más bonito.',
  'Te adoro.'
];
const EXTENSIONES = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
/* ===================================================================== */
