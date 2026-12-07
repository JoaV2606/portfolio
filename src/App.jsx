import { useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimate, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowDownRight, Copy, Github, Instagram, Linkedin, Mail, Phone, Play, Rewind } from 'lucide-react';
import { Carousel, DetailDialog, Header, SectionHeading } from './components';
import { navigation, profile, projects, services, skills } from './content';
import portrait from './assets/joaquin-vera-900.jpg';
import portraitSmall from './assets/joaquin-vera-432.jpg?inline';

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
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">Construyo interfaces con React y experimento con juegos en JavaScript. Aquí comparto lo que voy creando y aprendiendo.</p>
          <div className="hero-actions">
            <a className="button hero-project-link" href="#proyectos">Ver proyectos <ArrowDownRight size={18} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contacto">Contáctame</a>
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
        <SectionHeading id="sobre-mi" eyebrow="Mi recorrido" title="Sobre" accent="mí" />
        <div className="about-copy">
          <p>Soy {profile.fullName}. Me interesa el desarrollo frontend y cómo el diseño y el código se combinan para crear interfaces que se entiendan al usarlas.</p>
          <p>Aprendo construyendo. En este portafolio practico con React, y en Te Estorbas probé cómo convertir la idea de rebobinar en una mecánica de juego.</p>
        </div>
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
              <motion.ul className="skill-grid" style={{ '--skill-columns': items.length }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                {items.map(({ name, icon: Icon, color }) => (
                  <li key={name} className="card skill-card">
                    <Icon aria-hidden="true" style={{ color }} />
                    <span>{name}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectPreview({ image, rewindPreview }) {
  const [scope, animate] = useAnimate();
  const animation = useRef(null);
  const reducedMotion = useReducedMotion();

  function rewind() {
    animation.current?.stop();
    animation.current = animate([
      ['img', { x: [0, 7, -5, 3, 0], scale: [1, 1.045, 1.04, 1.02, 1] }, { duration: 0.58 }],
      ['.project-scan', { y: ['100%', '-100%'], opacity: [0, 0.62, 0.45, 0] }, { at: '<', duration: 0.58, ease: 'linear' }],
    ]);
  }

  return (
    <div className="project-preview" ref={scope}>
      <div className="project-screen">
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes="(max-width: 47rem) 87vw, (max-width: 80rem) 50vw, 40rem"
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          onError={showImageFallback}
        />
        {rewindPreview && <span className="project-scan" aria-hidden="true" />}
      </div>
      {rewindPreview && (
        <div className="project-transport">
          <span>Vista del juego</span>
          {!reducedMotion && (
            <button className="rewind-button" type="button" onClick={rewind}>
              <Rewind size={16} aria-hidden="true" /> Rebobinar vista
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Work() {
  return (
    <section className="section work-section" id="proyectos" aria-labelledby="proyectos-titulo">
      <div className="wrap">
        <SectionHeading id="proyectos" eyebrow="Lo que he creado" title="Proyectos" accent="destacados" />
        <div className="project-list">
          {projects.map((project) => (
            <article className="card project-card" key={project.title}>
              <ProjectPreview image={project.image} rewindPreview={project.rewindPreview} />
              <div className="project-copy">
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <div className="project-actions">
                  {project.demo && <a className="button" href={project.demo} target="_blank" rel="noopener noreferrer"><Play size={17} aria-hidden="true" />Jugar</a>}
                  {project.repository && <a className="button button-outline" href={project.repository} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" />Ver código</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({ onSelect }) {
  return (
    <section className="section services-section" id="servicios" aria-labelledby="servicios-titulo">
      <div className="wrap">
        <SectionHeading id="servicios" eyebrow="Lo que hago" title="Áreas que" accent="exploro" />
        <Carousel id="services" label="Servicios" items={services} render={({ icon: Icon, color, ...service }) => (
          <article className="card service-card" key={service.title}>
            <Icon className="service-icon" aria-hidden="true" style={{ color }} />
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <button type="button" className="text-button" onClick={() => onSelect(service)} aria-label={'Más sobre ' + service.title}>Más información</button>
          </article>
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
          <div className="contact-info">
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
          </div>
          <form className="card contact-form" onSubmit={submit}>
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
          </form>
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
        <div className="footer-main">
          <div><a className="brand" href="#inicio">{profile.name}<span>.</span></a><p>{profile.role}</p></div>
          <nav aria-label="Navegación del pie de página">
            {navigation.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
            <a href="#contacto">Contacto</a>
          </nav>
          <div className="social-links">
            {social.filter(([url]) => url).map(([url, name, Icon]) => <a className="icon-button" key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={17} /></a>)}
          </div>
        </div>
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
        <Skills />
        <Work />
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
