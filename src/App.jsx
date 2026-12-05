import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Copy, Github, Instagram, Linkedin, Mail, Phone, Quote, Star, Twitter } from 'lucide-react';
import { Carousel, DetailDialog, Header, PointerGlow, SectionHeading } from './components';
import { navigation, profile, projects, services, skills, testimonials } from './content';
import portrait from './assets/realidad-virtual.webp';

const roles = ['React Developer', 'Diseño de interfaces', 'Desarrollo frontend'];

function AnimatedRole() {
  const reduced = useReducedMotion();
  const [line, setLine] = useState({ role: 0, length: roles[0].length, deleting: false });

  useEffect(() => {
    if (reduced) return;
    const { role, length, deleting } = line;
    let next;
    let delay;

    if (!deleting && length === roles[role].length) {
      next = { ...line, deleting: true };
      delay = 2450;
    } else if (deleting && length === 0) {
      next = { role: (role + 1) % roles.length, length: 0, deleting: false };
      delay = 240;
    } else {
      next = { ...line, length: length + (deleting ? -1 : 1) };
      delay = deleting ? 35 : 65;
    }

    const timer = setTimeout(() => setLine(next), delay);
    return () => clearTimeout(timer);
  }, [line, reduced]);

  return (
    <span className="hero-role">
      <span className="sr-only">React Developer</span>
      <span aria-hidden="true">{reduced ? roles[0] : roles[line.role].slice(0, line.length)}<span className="type-caret" /></span>
    </span>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="inicio" aria-labelledby="intro-title">
      <motion.div className="hero-art" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>
        <img src={portrait} width="795" height="1060" alt="Persona con sudadera amarilla usando un visor de realidad virtual" fetchPriority="high" />
      </motion.div>
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
        <p className="hero-greeting">¡Hola! Soy <strong>{profile.name}</strong></p>
        <h1 id="intro-title">Desarrollo web creativo <AnimatedRole /></h1>
        <p className="hero-description">Creo experiencias digitales con React y llevo ideas del primer boceto a interfaces listas para usar.</p>
        <div className="hero-actions">
          <a className="button" href="#contacto">Contáctame</a>
          <a className="button button-outline" href="#proyectos">Ver proyectos</a>
        </div>
      </motion.div>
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
              <motion.ul className="skill-grid" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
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

function ProjectArt({ project }) {
  return (
    <div className="project-art" data-theme={project.theme} aria-hidden="true">
      <div className="art-browser">
        <div className="art-chrome"><i /><i /><i /><span>{project.title}</span></div>
        <div className="art-content">
          <div><b>{project.headline}</b><i /><i /><em /></div>
          <div className="art-orb"><strong>{project.mark}</strong></div>
        </div>
        <div className="art-mosaic"><i /><i /><i /></div>
      </div>
      <div className="art-phone"><i /><b>{project.mark}</b><i /><i /><i /></div>
    </div>
  );
}

function Work({ onSelect }) {
  return (
    <section className="section work-section" id="proyectos" aria-labelledby="proyectos-titulo">
      <div className="wrap">
        <SectionHeading id="proyectos" eyebrow="Mi portafolio" title="Proyectos" accent="destacados" />
        <Carousel id="work" label="Proyectos destacados" items={projects} render={(project) => (
          <article className="card project-card" key={project.title}>
            <ProjectArt project={project} />
            <div className="project-actions">
              {project.repository && <a className="icon-button" href={project.repository} target="_blank" rel="noreferrer" aria-label={'Repositorio de ' + project.title}><Github size={17} /></a>}
              {project.demo && <a className="icon-button" href={project.demo} target="_blank" rel="noreferrer" aria-label={'Sitio de ' + project.title}><ArrowUpRight size={17} /></a>}
              <button className="icon-button" type="button" onClick={() => onSelect(project)} aria-label={'Ver detalles de ' + project.title}><ArrowUpRight size={17} /></button>
            </div>
            <div className="project-copy">
              <p className="project-type">{project.type} · Ejemplo</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </article>
        )} />
      </div>
    </section>
  );
}

function Services({ onSelect }) {
  return (
    <section className="section services-section" id="servicios" aria-labelledby="servicios-titulo">
      <div className="wrap">
        <SectionHeading id="servicios" eyebrow="Lo que hago" title="Mis" accent="servicios" description="Del primer boceto a una web que funciona en cualquier pantalla." />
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

function Testimonials() {
  return (
    <section className="section testimonials-section" id="testimonios" aria-labelledby="testimonios-titulo">
      <div className="wrap">
        <SectionHeading id="testimonios" eyebrow="Testimonios" title="Comentarios de" accent="colaboración" />
        <Carousel id="quotes" label="Ejemplos de testimonios" items={testimonials} maxColumns={2} render={(item) => (
          <figure className="card quote-card" key={item.name}>
            <Quote className="quote-mark" aria-hidden="true" />
            <div className="stars" aria-label="5 de 5 estrellas">
              {Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" aria-hidden="true" />)}
            </div>
            <blockquote>«{item.quote}»</blockquote>
            <figcaption><span className="quote-avatar" data-theme={item.theme} aria-hidden="true">{item.initials}</span><div><strong>{item.name}</strong><small>{item.role}</small></div></figcaption>
          </figure>
        )} />
      </div>
    </section>
  );
}

function Footer() {
  const social = [[profile.github, 'GitHub', Github], [profile.linkedin, 'LinkedIn', Linkedin], [profile.twitter, 'X', Twitter]];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div><a className="brand" href="#inicio">Portafolio<span>.</span></a><p>Desarrollo web creativo</p></div>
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
      <PointerGlow />
      <Header />
      <main>
        <Hero />
        <Skills />
        <Work onSelect={setDetail} />
        <Services onSelect={setDetail} />
        <Contact />
        <Testimonials />
      </main>
      <Footer />
      <AnimatePresence>
        {detail && <DetailDialog detail={detail} onClose={() => setDetail(null)} />}
      </AnimatePresence>
    </>
  );
}
