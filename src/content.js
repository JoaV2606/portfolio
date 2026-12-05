import { CodeXml, Palette, Smartphone, Server, ShoppingCart, ChartNoAxesCombined } from 'lucide-react';
import {
  SiFigma, SiFirebase, SiFramer, SiGit, SiGithub, SiGraphql, SiJavascript, SiMongodb,
  SiNodedotjs, SiReact, SiTailwindcss, SiVite,
} from 'react-icons/si';

export const profile = {
  name: 'Tu nombre',
  email: 'joaquinv2606@gmail.com',
  phone: '(+51) 919503719',
  github: 'https://github.com/JoaV2606',
  instagram: 'https://www.instagram.com/joav2606/',
  linkedin: 'https://www.linkedin.com/in/joaquin-rodrigo-vera-ch%C3%A1vez-130441341/',
  twitter: '',
};

export const navigation = [
  ['inicio', 'Inicio'],
  ['habilidades', 'Habilidades'],
  ['proyectos', 'Proyectos'],
  ['servicios', 'Servicios'],
  ['testimonios', 'Testimonios'],
];

export const skills = [
  {
    label: 'Frontend',
    items: [
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Framer Motion', icon: SiFramer, color: '#f48ef4' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#75b558' },
      { name: 'MongoDB', icon: SiMongodb, color: '#43c668' },
      { name: 'Firebase', icon: SiFirebase, color: '#ffba2e' },
      { name: 'GraphQL', icon: SiGraphql, color: '#f35cbb' },
    ],
  },
  {
    label: 'Herramientas',
    items: [
      { name: 'Git', icon: SiGit, color: '#f46a50' },
      { name: 'GitHub', icon: SiGithub, color: '#eee' },
      { name: 'Figma', icon: SiFigma, color: '#f788af' },
      { name: 'Vite', icon: SiVite, color: '#b78cff' },
    ],
  },
];

export const projects = [
  {
    title: 'Norte Studio', theme: 'ember', mark: 'N', headline: 'Objetos con carácter',
    type: 'Comercio electrónico', tags: ['React', 'Node.js', 'MongoDB'],
    summary: 'Una tienda de objetos con un catálogo visual y un carrito fácil de usar.',
    details: 'Concepto de tienda en línea centrado en el catálogo, el filtrado de productos y un flujo de compra que conserva el carrito entre visitas.',
    repository: '', demo: '',
  },
  {
    title: 'Órbita', theme: 'violet', mark: 'O', headline: 'Todo en su órbita',
    type: 'Panel de control', tags: ['React', 'Tailwind CSS', 'Chart.js'],
    summary: 'Un panel para seguir actividad, objetivos e indicadores en un solo lugar.',
    details: 'Concepto de panel con una vista general de métricas, comparaciones por periodo y estados legibles en pantallas pequeñas.',
    repository: '', demo: '',
  },
  {
    title: 'Marco Digital', theme: 'blue', mark: 'M', headline: 'Trabajo que habla',
    type: 'Portafolio', tags: ['React', 'Vite', 'Framer Motion'],
    summary: 'Un escaparate digital para presentar proyectos como estudios de caso.',
    details: 'Concepto de portafolio para creativos, con una portada clara, proyectos visuales y transiciones que acompañan la lectura.',
    repository: '', demo: '',
  },
  {
    title: 'Ruta Verde', theme: 'green', mark: 'R', headline: 'Explora más cerca',
    type: 'Guía interactiva', tags: ['React', 'Leaflet', 'CSS'],
    summary: 'Una guía visual para explorar y guardar rutas al aire libre.',
    details: 'Concepto de guía con fichas de rutas, filtros por dificultad y una selección de favoritos.',
    repository: '', demo: '',
  },
  {
    title: 'Pulso', theme: 'pink', mark: 'P', headline: 'Haz tiempo para ti',
    type: 'Aplicación web', tags: ['React', 'Firebase', 'Tailwind CSS'],
    summary: 'Una aplicación para organizar hábitos y revisar el progreso semanal.',
    details: 'Concepto de aplicación con registro diario de hábitos y una vista semanal que ayuda a detectar patrones.',
    repository: '', demo: '',
  },
  {
    title: 'Atlas Café', theme: 'gold', mark: 'A', headline: 'De origen a taza',
    type: 'Sitio de marca', tags: ['React', 'Vite', 'CSS'],
    summary: 'Un sitio para descubrir cafés de origen y métodos de preparación.',
    details: 'Concepto de sitio editorial con fichas de café, notas de cata y guías de preparación adaptadas al móvil.',
    repository: '', demo: '',
  },
];

export const services = [
  { title: 'Desarrollo web', icon: CodeXml, color: '#ffd12a', summary: 'Sitios y aplicaciones con React, desde una página de presentación hasta interfaces con datos.', details: 'Componentes reutilizables, navegación clara y una estructura fácil de mantener a medida que el proyecto crece.' },
  { title: 'Diseño de interfaces', icon: Palette, color: '#fc798a', summary: 'Prototipos y sistemas visuales que ayudan a entender y usar un producto.', details: 'Trabajo sobre flujos, jerarquía visual, estados de interfaz y componentes para que cada pantalla tenga un propósito claro.' },
  { title: 'Diseño adaptable', icon: Smartphone, color: '#53d8df', summary: 'Experiencias que se adaptan a móviles, tabletas y escritorios.', details: 'Revisión de puntos de quiebre, navegación táctil, legibilidad y recorridos con teclado.' },
  { title: 'Integración de APIs', icon: Server, color: '#59bce8', summary: 'Conexión de interfaces con servicios y fuentes de datos.', details: 'Integración de datos con estados de carga, mensajes de error comprensibles y manejo de respuestas vacías.' },
  { title: 'Tiendas en línea', icon: ShoppingCart, color: '#ffc449', summary: 'Catálogos, fichas de producto y flujos de carrito pensados para comprar con facilidad.', details: 'Diseño y desarrollo de listados, búsqueda o filtros de productos, y acciones de compra que se entienden en cada paso.' },
  { title: 'Optimización web', icon: ChartNoAxesCombined, color: '#a892ff', summary: 'Mejoras de carga, accesibilidad y rendimiento en páginas existentes.', details: 'Revisión del peso de imágenes y fuentes, la estructura semántica y la estabilidad visual durante la carga.' },
];

export const testimonials = [
  { name: 'Ejemplo de diseño', initials: 'D', role: 'Comentario ilustrativo', theme: 'violet', quote: 'El prototipo nos permitió probar el recorrido antes de empezar el desarrollo.' },
  { name: 'Ejemplo de desarrollo', initials: 'W', role: 'Comentario ilustrativo', theme: 'blue', quote: 'La navegación en el móvil quedó clara y pudimos actualizar el contenido con facilidad.' },
  { name: 'Ejemplo de colaboración', initials: 'C', role: 'Comentario ilustrativo', theme: 'ember', quote: 'Los avances nos ayudaron a dar comentarios concretos en cada etapa del proyecto.' },
];
