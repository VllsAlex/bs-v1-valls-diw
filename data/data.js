
/* =================================
   INFORMACIÓN DE LA CAFETERÍA
================================= */

export const cafeteria = {
  nombre: 'Café Aroma',
  descripcion: 'Un lugar donde disfrutar del buen café y los pequeños momentos.',
  logo: '☕',
  direccion: 'Calle Mayor, 25, Cocentaina, Alicante',
  telefono: '+34 600 123 456',
  email: 'hola@cafearoma.es',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/'
}


/* =================================
   NAVEGACIÓN
================================= */

export const enlaces = [
  { nombre: 'Inicio', url: '#inicio' },
  { nombre: 'Nuestra carta', url: '#carta' },
  { nombre: 'Horario', url: '#horario' },
  { nombre: 'Contacto', url: '#contacto' }
]


/* =================================
   IMÁGENES DEL CARRUSEL
================================= */

export const imagenesCarrusel = [
  {
    id: 1,
    imagen: '/images/cafeteria.jpeg',
    textoAlternativo: 'Interior de Café Aroma',
    titulo: 'Bienvenido a Café Aroma',
    descripcion: 'Tu rincón favorito para disfrutar de cada momento.'
  },
  {
    id: 2,
    imagen: '/images/cafe.jpeg',
    textoAlternativo: 'Café recién preparado',
    titulo: 'El mejor café para empezar el día',
    descripcion: 'Seleccionamos café de calidad para cada taza.'
  },
  {
    id: 3,
    imagen: '/images/pasteles.jpg',
    textoAlternativo: 'Pasteles artesanales',
    titulo: 'Dulces momentos',
    descripcion: 'Descubre nuestra selección de productos artesanales.'
  }
]


/* =================================
   PRODUCTOS DE LA CARTA
================================= */

export const productos = [
  {
    id: 1,
    nombre: 'Café solo',
    descripcion: 'Café espresso de sabor intenso y aroma equilibrado.',
    precio: 1.40,
    imagen: '/images/cafe-solo.jpg',
    categoria: 'Bebidas',
    nuevo: false,
    vegano: true
  },
  {
    id: 2,
    nombre: 'Café con leche',
    descripcion: 'Espresso acompañado de leche cremosa.',
    precio: 1.80,
    imagen: '/images/cafe-leche.jpg',
    categoria: 'Bebidas',
    nuevo: false,
    vegano: false
  },
  {
    id: 3,
    nombre: 'Capuccino',
    descripcion: 'Café espresso con leche vaporizada y espuma.',
    precio: 2.50,
    imagen: '/images/capuccino.jpg',
    categoria: 'Bebidas',
    nuevo: true,
    vegano: false
  },
  {
    id: 4,
    nombre: 'Croissant',
    descripcion: 'Croissant de mantequilla recién horneado.',
    precio: 2.00,
    imagen: '/images/croissant.jpg',
    categoria: 'Dulces',
    nuevo: false,
    vegano: false
  },
  {
    id: 5,
    nombre: 'Tarta de queso',
    descripcion: 'Tarta cremosa de queso con base de galleta.',
    precio: 3.80,
    imagen: '/images/tarta-queso.jpg',
    categoria: 'Dulces',
    nuevo: true,
    vegano: false
  },
  {
    id: 6,
    nombre: 'Tostada de aguacate',
    descripcion: 'Pan artesanal con aguacate y aceite de oliva.',
    precio: 3.50,
    imagen: '/images/tostada.jpg',
    categoria: 'Salados',
    nuevo: false,
    vegano: true
  },
  {
    id: 7,
    nombre: 'Bocadillo de jamón',
    descripcion: 'Pan crujiente con jamón serrano y tomate.',
    precio: 4.00,
    imagen: '/images/bocadillo.jpg',
    categoria: 'Salados',
    nuevo: false,
    vegano: false
  },
  {
    id: 8,
    nombre: 'Zumo de naranja',
    descripcion: 'Zumo natural de naranja recién exprimido.',
    precio: 2.80,
    imagen: '/images/zumo.jpg',
    categoria: 'Bebidas',
    nuevo: false,
    vegano: true
  }
]


/* =================================
   HORARIOS
================================= */

export const horarios = [
  { dia: 'Lunes', apertura: '08:00', cierre: '20:00' },
  { dia: 'Martes', apertura: '08:00', cierre: '20:00' },
  { dia: 'Miércoles', apertura: '08:00', cierre: '20:00' },
  { dia: 'Jueves', apertura: '08:00', cierre: '20:00' },
  { dia: 'Viernes', apertura: '08:00', cierre: '21:00' },
  { dia: 'Sábado', apertura: '09:00', cierre: '21:00' },
  { dia: 'Domingo', apertura: null, cierre: null }
]


/* =================================
   INFORMACIÓN DE CONTACTO
================================= */

export const contacto = {
  direccion: 'Calle Mayor, 25, Cocentaina, Alicante',
  telefono: '+34 600 123 456',
  email: 'hola@cafearoma.es',
  mapa: 'https://www.google.com/maps?q=Cocentaina&output=embed'
}
