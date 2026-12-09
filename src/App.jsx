import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowDownRight, CodeXml, Copy, Download, Github, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { Carousel, DetailDialog, Header, ProjectCarousel, Reveal, SectionHeading } from './components';
import { navigation, profile, projects, services, skills } from './content';
import portrait from './assets/joaquin-vera-cv-900.webp';
import portraitSmall from './assets/joaquin-vera-cv-432.webp';
import cvFile from './assets/cv-joaquin-vera.pdf?url';

const heroRoles = [profile.role, 'Interfaces web', 'React y JavaScript'];
const roleHold = 1850;

const codeExamples = [
  { comment: '// Colum: filtrar tarjetas', source: 'const pendientes = tarjetas.filter(\n  tarjeta => !tarjeta.completada\n);' },
  { comment: '// Margen: leer notas por bloques', source: 'const notas = bloques.map(\n  bloque => bloque.texto\n);' },
  { comment: '// Te Estorbas: repetir movimientos', source: 'const copia = historial.slice();\ncopia.forEach(repetirMovimiento);' },
];

function AnimatedRole() {
  const [text, setText] = useState(profile.role);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let index = 0;
    let length = profile.role.length;
    let deleting = true;

    function step() {
      const phrase = heroRoles[index];
      length += deleting ? -1 : 1;
      setText(phrase.slice(0, length));

      if (length === 0) {
        index = (index + 1) % heroRoles.length;
        deleting = false;
        timer = setTimeout(step, 180);
      } else if (length === phrase.length) {
        deleting = true;
        timer = setTimeout(step, roleHold);
      } else {
        timer = setTimeout(step, deleting ? 30 : 55);
      }
    }

    function reset() {
      clearTimeout(timer);
      index = 0;
      length = profile.role.length;
      deleting = true;
      setText(profile.role);
      if (!reducedMotion.matches) timer = setTimeout(step, roleHold);
    }

    reset();
    reducedMotion.addEventListener('change', reset);
    return () => {
      clearTimeout(timer);
      reducedMotion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <p className="hero-role">
      <span className="sr-only">{profile.role}</span>
      <span className="hero-role-words" aria-hidden="true">
        <span className="hero-role-measure">{profile.role}</span>
        <span className="hero-role-typed">{text}</span>
      </span>
    </p>
  );
}

function showImageFallback({ currentTarget }) {
  currentTarget.removeAttribute('srcset');
}

function Portrait() {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 160, damping: 23 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 23 });

  function followPointer(event) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    rotateX.set((0.5 - (event.clientY - top) / height) * 8);
    rotateY.set(((event.clientX - left) / width - 0.5) * 10);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div className="hero-art" onPointerMove={followPointer} onPointerLeave={resetTilt}>
      <motion.div className="portrait-frame" style={{ rotateX, rotateY }}>
        <div className="portrait-window">
          <img
            src={portraitSmall}
            srcSet={`${portraitSmall} 432w, ${portrait} 900w`}
            sizes="(max-width: 47rem) 64vw, (max-width: 77rem) 31vw, 24rem"
            width="900"
            height="1200"
            alt={`Retrato de ${profile.name}`}
            fetchPriority="high"
            onError={showImageFallback}
          />
        </div>
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="intro-title">
      <div className="hero-layout">
        <Portrait />
        <div className="hero-copy">
          <p className="hero-greeting">Hola, soy</p>
          <h1 id="intro-title">{profile.name}</h1>
          <AnimatedRole />
          <p className="hero-description">Construyo interfaces con React y experimento con juegos en JavaScript. Aquí comparto lo que voy creando y aprendiendo.</p>
          <div className="hero-actions">
            <a className="button hero-project-link" href="#proyectos">Ver proyectos <ArrowDownRight size={18} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contacto">Contáctame</a>
            <a className="button button-outline" href={cvFile} download="CV - Joaquin Rodrigo Vera Chávez.pdf">
              <Download size={17} aria-hidden="true" /> Descargar CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="sobre-mi" aria-labelledby="sobre-mi-titulo">
      <div className="wrap about-layout">
        <div className="about-aside">
          <SectionHeading id="sobre-mi" eyebrow="Mi recorrido" title="Sobre" accent="mí" />
          <Reveal className="about-code" delay={0.1} aria-hidden="true">
            <div className="about-code-header"><CodeXml size={18} /> JavaScript</div>
            <div className="about-code-stage">
              {codeExamples.map(({ comment, source }) => (
                <pre key={comment}><code><span>{comment}</span>{'\n\n'}{source}</code></pre>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal className="about-copy" delay={0.08}>
          <p>Soy {profile.fullName}, con interés en el desarrollo frontend y en la creación de experiencias digitales que integren diseño, tecnología y funcionalidad.</p>
          <p>Me enfoco en transformar ideas en interfaces intuitivas, modernas y funcionales, donde cada elemento visual y cada línea de código contribuyan a ofrecer una experiencia de usuario clara y eficiente.</p>
          <p>Mi aprendizaje se basa en la experimentación y el desarrollo de proyectos prácticos. A través de este portafolio, fortalezco mis conocimientos en React y Tailwind CSS, aplicando conceptos de diseño e interacción. Un ejemplo de ello es <em>Te Estorbas</em>, un proyecto en el que exploré cómo convertir el concepto de rebobinar en una mecánica de juego interactiva.</p>
          <p>Mi objetivo es continuar evolucionando como desarrollador frontend, aportando soluciones digitales que combinen creatividad, pensamiento lógico y orientación a resultados.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  const [selected, setSelected] = useState(0);
  const tabList = useRef(null);

  function onTabKey(event) {
    let next;
    if (event.key === 'ArrowRight') next = (selected + 1) % skills.length;
    if (event.key === 'ArrowLeft') next = (selected + skills.length - 1) % skills.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = skills.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabList.current.children[next].focus();
  }

  return (
    <section className="section skills-section" id="habilidades" aria-labelledby="habilidades-titulo">
      <div className="wrap">
        <SectionHeading id="habilidades" eyebrow="Lo que uso" title="Habilidades y" accent="tecnologías" />
        <div ref={tabList} className="skill-tabs" role="tablist" aria-label="Categorías de habilidades" onKeyDown={onTabKey}>
          {skills.map(({ label }, i) => (
            <button key={label} id={'skill-tab-' + i} aria-controls={'skill-panel-' + i} type="button" role="tab" aria-selected={selected === i} tabIndex={selected === i ? 0 : -1} onClick={() => setSelected(i)}>{label}</button>
          ))}
        </div>
        {skills.map(({ items, label }, i) => (
          <div key={label} id={'skill-panel-' + i} role="tabpanel" tabIndex={0} aria-labelledby={'skill-tab-' + i} hidden={selected !== i}>
            {selected === i && (
              <ul className="skill-grid" style={{ '--skill-columns': items.length }}>
                {items.map(({ name, icon: Icon, color }, index) => (
                  <Reveal as="li" key={name} className="card skill-card" delay={index * 0.065}>
                    <Icon aria-hidden="true" style={{ color }} />
                    <span>{name}</span>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section work-section" id="proyectos" aria-labelledby="proyectos-titulo">
      <div className="wrap">
        <SectionHeading id="proyectos" eyebrow="Lo que he creado" title="Proyectos" accent="destacados" />
        <ProjectCarousel>
          {projects.map(({ image, demo, ...project }, index) => (
            <Reveal as="article" className="card project-card" delay={Math.min(index, 2) * 0.075} key={project.title}>
              <figure className="project-preview">
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes="(max-width: 649px) 88vw, (max-width: 959px) 43vw, (max-width: 80rem) 28vw, 22rem"
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  onError={showImageFallback}
                />
              </figure>
              <div className="project-copy">
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <div className="project-actions">
                  {demo && (
                    <a className="button" href={demo.url} target="_blank" rel="noopener noreferrer">
                      <demo.icon size={17} aria-hidden="true" />{demo.label}
                    </a>
                  )}
                  {project.repository && <a className="button button-outline" href={project.repository} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" />Ver código</a>}
                </div>
              </div>
            </Reveal>
          ))}
        </ProjectCarousel>
      </div>
    </section>
  );
}

function Services({ onSelect }) {
  return (
    <section className="section services-section" id="servicios" aria-labelledby="servicios-titulo">
      <div className="wrap">
        <SectionHeading id="servicios" eyebrow="Lo que hago" title="Áreas que" accent="exploro" />
        <Carousel id="services" label="Servicios" items={services} render={({ icon: Icon, color, ...service }, index) => (
          <Reveal as="article" className="card service-card" key={service.title} delay={index * 0.075}>
            <Icon className="service-icon" aria-hidden="true" style={{ color }} />
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <button type="button" className="text-button" onClick={() => onSelect(service)} aria-label={'Más sobre ' + service.title}>Más información</button>
          </Reveal>
        )} />
      </div>
    </section>
  );
}

function Contact() {
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  const draftInput = useRef(null);
  const contactInfo = [
    { label: 'Correo', value: profile.email, icon: Mail, href: profile.email && 'mailto:' + profile.email },
    { label: 'Teléfono', value: profile.phone, icon: Phone, href: profile.phone && 'tel:' + profile.phone.replace(/[^+\d]/g, '') },
  ];
  const socialProfiles = [
    { name: 'GitHub', url: profile.github, icon: Github },
    { name: 'Instagram', url: profile.instagram, icon: Instagram },
    { name: 'LinkedIn', url: profile.linkedin, icon: Linkedin },
  ].filter(({ url }) => url);

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    const message = form.get('message').trim();
    if (!name || !message) {
      setStatus('Escribe tu nombre y un mensaje para preparar el borrador.');
      return;
    }
    const body = 'Nombre: ' + name + '\nCorreo: ' + form.get('email').trim() + '\n\n' + message;
    setDraft(body);
    setStatus('Borrador preparado.');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus('Borrador copiado.');
    } catch {
      draftInput.current?.select();
      setStatus('Texto seleccionado. Puedes copiarlo con Ctrl+C.');
    }
  }

  return (
    <section className="section contact-section" id="contacto" aria-labelledby="contacto-titulo">
      <div className="wrap contact-wrap">
        <SectionHeading id="contacto" eyebrow="Hablemos" title="Ponte en" accent="contacto" />
        <div className="contact-grid">
          <Reveal className="contact-info">
            <dl className="contact-info">
              {contactInfo.map(({ label, value, icon: Icon, href }) => (
                <div className="card contact-row" key={label}>
                  <span className="contact-icon"><Icon size={21} aria-hidden="true" /></span>
                  <div>
                    <dt>{label}</dt>
                    <dd>{href ? <a href={href}>{value}</a> : value || 'Por configurar'}</dd>
                  </div>
                </div>
              ))}
            </dl>
            {socialProfiles.length > 0 && (
              <nav className="card contact-row contact-socials" aria-label="Redes sociales">
                {socialProfiles.map(({ name, url, icon: Icon }) => (
                  <a key={name} className="contact-icon" href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                    <Icon size={21} aria-hidden="true" />
                  </a>
                ))}
              </nav>
            )}
          </Reveal>
          <Reveal as="form" className="card contact-form" delay={0.08} onSubmit={submit}>
            <label>Tu nombre<input name="name" placeholder="Nombre" maxLength={100} autoComplete="name" required /></label>
            <label>Tu correo<input name="email" type="email" placeholder="correo@ejemplo.com" maxLength={150} autoComplete="email" required /></label>
            <label>Tu mensaje<textarea name="message" placeholder="Cuéntame sobre tu proyecto" rows={4} maxLength={1500} required /></label>
            <button className="button" type="submit">Preparar mensaje</button>
            <p className="form-status" role="status">{status}</p>
            {draft && (
              <div className="draft">
                <label>Borrador<textarea ref={draftInput} value={draft} rows={4} readOnly /></label>
                <div className="draft-actions">
                  <button type="button" className="button button-outline" onClick={copy}><Copy size={16} /> Copiar borrador</button>
                  {profile.email && <a className="button" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent('Contacto desde el portafolio') + '&body=' + encodeURIComponent(draft)}>Abrir correo</a>}
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const social = [[profile.github, 'GitHub', Github], [profile.instagram, 'Instagram', Instagram], [profile.linkedin, 'LinkedIn', Linkedin]];
  return (
    <footer className="footer">
      <div className="wrap">
        <Reveal className="footer-main">
          <div><a className="brand" href="#inicio">{profile.name}<span>.</span></a><p>{profile.role}</p></div>
          <nav aria-label="Navegación del pie de página">
            {navigation.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
            <a href="#contacto">Contacto</a>
          </nav>
          <div className="social-links">
            {social.filter(([url]) => url).map(([url, name, Icon]) => <a className="icon-button" key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={17} /></a>)}
          </div>
        </Reveal>
        <p className="copyright">© {new Date().getFullYear()} {profile.name} · Hecho con React y Tailwind CSS</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [detail, setDetail] = useState(null);

  return (
    <>
      <a className="skip-link" href="#inicio">Saltar al contenido</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Services onSelect={setDetail} />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {detail && <DetailDialog detail={detail} onClose={() => setDetail(null)} />}
      </AnimatePresence>
    </>
  );
}
