import columScreenshot from './assets/colum-1200.webp';
import columScreenshotSmall from './assets/colum-512.webp';
import margenScreenshot from './assets/margen-1200.webp';
import margenScreenshotSmall from './assets/margen-512.webp?inline';
import teEstorbasScreenshot from './assets/te-estorbas-1200.jpg';
import teEstorbasScreenshotSmall from './assets/te-estorbas-512.jpg?inline';
import { CodeXml, ExternalLink, Gamepad2, Play, Rocket } from 'lucide-react';
import {
  SiCss, SiFramer, SiGit, SiGithub, SiGithubpages, SiHtml5, SiJavascript,
  SiReact, SiTailwindcss, SiVite,
} from 'react-icons/si';

export const profile = {
  name: 'Joaquin Vera',
  fullName: 'Joaquin Rodrigo Vera Chávez',
  role: 'Desarrollador frontend',
  email: 'joaquinv2606@gmail.com',
  phone: '(+51) 919503719',
  github: 'https://github.com/JoaV2606',
  instagram: 'https://www.instagram.com/joav2606/',
  linkedin: 'https://www.linkedin.com/in/joaquin-rodrigo-vera-ch%C3%A1vez-130441341/',
};

export const navigation = [
  ['inicio', 'Inicio'],
  ['sobre-mi', 'Sobre mí'],
  ['proyectos', 'Proyectos'],
  ['habilidades', 'Habilidades'],
  ['servicios', 'Lo que hago'],
];

export const skills = [
  {
    label: 'Frontend',
    items: [
      { name: 'HTML', icon: SiHtml5, color: '#f0846a' },
      { name: 'CSS', icon: SiCss, color: '#bb9af6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'React', icon: SiReact, color: '#61dafb' },
    ],
  },
  {
    label: 'Estilos y animación',
    items: [
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Framer Motion', icon: SiFramer, color: '#f48ef4' },
    ],
  },
  {
    label: 'Herramientas',
    items: [
      { name: 'Git', icon: SiGit, color: '#f46a50' },
      { name: 'GitHub', icon: SiGithub, color: '#f3e6ee' },
      { name: 'Vite', icon: SiVite, color: '#b78cff' },
      { name: 'GitHub Pages', icon: SiGithubpages, color: '#edb29b' },
    ],
  },
];

export const projects = [
  {
    title: 'Colum',
    image: {
      src: columScreenshotSmall,
      srcSet: `${columScreenshotSmall} 512w, ${columScreenshot} 1200w`,
      width: 1200,
      height: 620,
      alt: 'Tablero Kanban de Colum con tarjetas distribuidas en listas según su estado',
    },
    type: 'Aplicación web', tags: ['JavaScript', 'IndexedDB', 'Kanban'],
    summary: 'Un espacio para escribir páginas por bloques, gestionar tareas y organizar proyectos en tableros Kanban con tarjetas que se pueden arrastrar y filtrar.',
    repository: 'https://github.com/JoaV2606/Colum',
    demo: { url: 'https://joav2606.github.io/Colum/', label: 'Ver demo', icon: ExternalLink },
  },
  {
    title: 'Margen',
    image: {
      src: margenScreenshotSmall,
      srcSet: `${margenScreenshotSmall} 512w, ${margenScreenshot} 1200w`,
      width: 1200,
      height: 620,
      alt: 'Panel de inicio de Margen con la barra lateral de páginas y las tarjetas de favoritos',
    },
    type: 'Aplicación web', tags: ['JavaScript', 'IndexedDB', 'SQLite'],
    summary: 'Un entorno digital diseñado para optimizar la organización y productividad, permitiendo crear notas mediante bloques, estructurar información en páginas y subpáginas, y gestionar el seguimiento de tareas de manera clara, intuitiva y eficiente.',
    repository: 'https://github.com/JoaV2606/Margen',
    demo: { url: 'https://joav2606.github.io/Margen/', label: 'Ver demo', icon: ExternalLink },
  },
  {
    title: 'Te Estorbas',
    image: {
      src: teEstorbasScreenshotSmall,
      srcSet: `${teEstorbasScreenshotSmall} 512w, ${teEstorbasScreenshot} 1200w`,
      width: 1200,
      height: 576,
      alt: 'Partida de Te Estorbas con el personaje y su copia frente a plataformas e interruptores',
    },
    type: 'Juego para navegador', tags: ['JavaScript', 'HTML', 'CSS'],
    summary: 'Un juego de plataformas y puzles donde rebobinar crea una copia que repite tus movimientos.',
    repository: 'https://github.com/JoaV2606/Te-Estorbas',
    demo: { url: 'https://joav2606.github.io/Te-Estorbas/', label: 'Jugar', icon: Play },
  },
];

export const services = [
  {
    title: 'Interfaces web', icon: CodeXml, color: '#e9ab93',
    summary: 'Construyo interfaces con componentes reutilizables y pruebo cómo se usan en distintas pantallas.',
    details: 'En este portafolio usé React para las secciones, Tailwind CSS para los estilos y Framer Motion para el texto animado y los carruseles.',
  },
  {
    title: 'Juegos para navegador', icon: Gamepad2, color: '#e0a095',
    summary: 'Exploro cómo una regla sencilla puede dar lugar a varios retos jugables.',
    details: 'En Te Estorbas, la mecánica de rebobinar sirve para resolver puzles. Se puede jugar en el navegador con teclado o controles táctiles.',
  },
  {
    title: 'Publicación web', icon: Rocket, color: '#e3ae7c',
    summary: 'Uso Git y GitHub para guardar cambios y publicar proyectos que cualquiera pueda probar.',
    details: 'Este portafolio se compila con Vite y se publica en GitHub Pages. El código se puede consultar en el repositorio.',
  },
];
