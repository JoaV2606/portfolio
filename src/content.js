import { CodeXml, Gamepad2, Rocket } from 'lucide-react';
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
  ['habilidades', 'Habilidades'],
  ['proyectos', 'Proyectos'],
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
      { name: 'GitHub Pages', icon: SiGithubpages, color: '#efb1c4' },
    ],
  },
];

export const projects = [
  {
    title: 'Te Estorbas', theme: 'ember', mark: 'R', headline: 'Rebobina y crea una copia',
    type: 'Juego para navegador', tags: ['JavaScript', 'HTML', 'CSS'],
    summary: 'Un juego de plataformas y puzles donde rebobinar crea una copia que repite tus movimientos.',
    details: 'En cada nivel puedes dejar una copia para activar interruptores y abrirte paso hacia la salida. El juego incluye una campaña, retos semanales y controles táctiles.',
    repository: 'https://github.com/JoaV2606/Te-Estorbas',
    demo: 'https://joav2606.github.io/Te-Estorbas/',
  },
  {
    title: 'Mi portafolio', theme: 'pink', mark: 'JV', headline: 'Joaquin Vera',
    type: 'Sitio personal', tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    summary: 'Mi espacio para reunir proyectos, explorar animaciones y compartir lo que estoy construyendo.',
    details: 'Una web adaptable donde practico la navegación con teclado, el diseño de tarjetas y las transiciones. La publico con GitHub Pages.',
    repository: 'https://github.com/JoaV2606/portfolio',
    demo: '',
  },
];

export const services = [
  {
    title: 'Interfaces web', icon: CodeXml, color: '#f1abc0',
    summary: 'Construyo interfaces con componentes reutilizables y pruebo cómo se usan en distintas pantallas.',
    details: 'En este portafolio usé React para las secciones, Tailwind CSS para los estilos y Framer Motion para el texto animado y los carruseles.',
  },
  {
    title: 'Juegos para navegador', icon: Gamepad2, color: '#daa1e0',
    summary: 'Exploro cómo una regla sencilla puede dar lugar a varios retos jugables.',
    details: 'En Te Estorbas, la mecánica de rebobinar sirve para resolver puzles. Se puede jugar en el navegador con teclado o controles táctiles.',
  },
  {
    title: 'Publicación web', icon: Rocket, color: '#f6baaa',
    summary: 'Uso Git y GitHub para guardar cambios y publicar proyectos que cualquiera pueda probar.',
    details: 'Este portafolio se compila con Vite y se publica en GitHub Pages. El código se puede consultar en el repositorio.',
  },
];
