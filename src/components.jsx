import { Children, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Menu, Pause, Play, X } from 'lucide-react';
import { navigation, profile } from './content';

export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" onClick={() => setOpen(false)}>{profile.name}<span>.</span></a>
      <button
        ref={button}
        className="menu-toggle"
        type="button"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="main-navigation" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
        {navigation.map(([id, title]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{title}</a>)}
        <a className="button" href="#contacto" onClick={() => setOpen(false)}>Contacto</a>
      </nav>
    </header>
  );
}

export function Reveal({ as = 'div', className, delay = 0, ...props }) {
  const reducedMotion = useReducedMotion();
  const Element = motion[as];
  return (
    <Element
      {...props}
      className={'reveal ' + className}
      variants={{ hidden: { opacity: 0.52, y: 12 }, shown: { opacity: 1, y: 0 } }}
      initial={reducedMotion ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.62, delay: reducedMotion ? 0 : delay, ease: [0.33, 1, 0.68, 1] }}
    />
  );
}

export function SectionHeading({ id, eyebrow, title, accent, description }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id + '-titulo'}>{title} <span>{accent}</span></h2>
      <motion.div
        className="heading-rule"
        aria-hidden="true"
        variants={{ hidden: { '--heading-scale': 0.28 }, shown: { '--heading-scale': 1 } }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}

export function ProjectCarousel({ children }) {
  const viewport = useRef(null);
  const inView = useInView(viewport, { amount: 0.3 });
  const columns = useColumns(3);
  const cards = Children.toArray(children);
  const slots = Math.min(columns, cards.length);
  const positions = cards.length > slots ? cards.length : 1;
  const [position, setPosition] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = position % positions;

  useEffect(() => {
    if (!inView || positions < 2 || paused || hovered || focused) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      if (!document.hidden && !preference.matches) {
        setPosition((current) => (current + 1) % positions);
      }
    }, 7000);
    return () => window.clearInterval(timer);
  }, [active, inView, positions, paused, hovered, focused]);

  function move(direction) {
    setPosition((current) => (current + direction + positions) % positions);
  }

  function onViewportKeyDown(event) {
    if (event.target !== event.currentTarget || positions < 2) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  return (
    <div
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}
    >
      <motion.div
        className="project-list"
        id="project-list"
        ref={viewport}
        style={{ '--project-columns': Math.max(slots, 1) }}
        role="group"
        aria-label="Proyectos destacados"
        aria-roledescription={positions > 1 ? 'carrusel' : undefined}
        tabIndex={positions > 1 ? 0 : undefined}
        onKeyDown={onViewportKeyDown}
        onPanEnd={(_event, { offset }) => {
          if (positions > 1 && Math.abs(offset.x) > Math.max(50, Math.abs(offset.y))) {
            move(offset.x < 0 ? 1 : -1);
          }
        }}
      >
        {Array.from({ length: positions }, (_, index) => (
          <div
            className="project-slide"
            data-active={index === active || undefined}
            inert={index !== active}
            aria-hidden={index !== active || undefined}
            key={index}
          >
            {Array.from({ length: slots }, (_, offset) => cards[(index + offset) % cards.length])}
          </div>
        ))}
      </motion.div>
      {positions > 1 && (
        <div className="carousel-controls project-carousel-controls">
          <button className="carousel-arrow" type="button" aria-label="Proyecto anterior" aria-controls="project-list" onClick={() => move(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          {Array.from({ length: positions }, (_, index) => (
            <button
              className="carousel-dot"
              type="button"
              aria-label={'Mostrar proyectos desde la posición ' + (index + 1)}
              aria-current={index === active ? 'true' : undefined}
              aria-controls="project-list"
              key={index}
              onClick={() => setPosition(index)}
            ><span /></button>
          ))}
          <button className="carousel-arrow" type="button" aria-label="Proyecto siguiente" aria-controls="project-list" onClick={() => move(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button className="carousel-arrow project-playback" type="button" aria-label={paused ? 'Reanudar reproducción automática' : 'Pausar reproducción automática'} aria-controls="project-list" onClick={() => setPaused((value) => !value)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}

function useColumns(maxColumns) {
  const read = () => {
    if (matchMedia('(min-width: 960px)').matches) return maxColumns;
    if (matchMedia('(min-width: 650px)').matches) return Math.min(maxColumns, 2);
    return 1;
  };
  const [columns, setColumns] = useState(read);

  useEffect(() => {
    const queries = [matchMedia('(min-width: 960px)'), matchMedia('(min-width: 650px)')];
    function update() {
      setColumns(read());
    }
    queries.forEach((query) => query.addEventListener('change', update));
    return () => queries.forEach((query) => query.removeEventListener('change', update));
  }, [maxColumns]);

  return columns;
}

export function Carousel({ id, label, items, maxColumns = 3, render }) {
  const columns = useColumns(maxColumns);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const pageCount = Math.ceil(items.length / columns);
  const page = Math.min(Math.floor(index / columns), pageCount - 1);
  const first = Math.min(page * columns, Math.max(0, items.length - columns));
  const reducedMotion = useReducedMotion();

  function select(next) {
    const newPage = (next + pageCount) % pageCount;
    if (newPage === page) return;
    setDirection(next > page ? 1 : -1);
    setIndex(newPage * columns);
  }

  function onKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(page + (event.key === 'ArrowRight' ? 1 : -1));
  }

  return (
    <div className="carousel" aria-label={label} aria-roledescription="carrusel" role="group" onKeyDown={onKeyDown}>
      <div className="carousel-window" id={id + '-panel'}>
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={columns + '-' + page}
            className="carousel-grid"
            style={{ '--columns': columns }}
            custom={direction}
            variants={{
              enter: (step) => ({ opacity: 0, x: reducedMotion ? 0 : step * 36 }),
              show: { opacity: 1, x: 0 },
              exit: (step) => ({ opacity: 0, x: reducedMotion ? 0 : step * -36 }),
            }}
            initial="enter"
            animate="show"
            exit="exit"
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: 'easeOut' }}
            onPanEnd={(_event, info) => {
              if (Math.abs(info.offset.x) > 55 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
                select(page + (info.offset.x < 0 ? 1 : -1));
              }
            }}
          >
            {items.slice(first, first + columns).map(render)}
          </motion.div>
        </AnimatePresence>
      </div>
      {pageCount > 1 && (
        <div className="carousel-controls">
          <button className="carousel-arrow" type="button" onClick={() => select(page - 1)} aria-label="Página anterior">
            <ChevronLeft size={17} />
          </button>
          {Array.from({ length: pageCount }, (_, i) => (
            <button
              className="carousel-dot"
              type="button"
              key={i}
              aria-label={'Ir a la página ' + (i + 1)}
              aria-current={page === i ? 'page' : undefined}
              aria-controls={id + '-panel'}
              onClick={() => select(i)}
            ><span /></button>
          ))}
          <button className="carousel-arrow" type="button" onClick={() => select(page + 1)} aria-label="Página siguiente">
            <ChevronRight size={17} />
          </button>
          <span className="sr-only" role="status">Página {page + 1} de {pageCount}</span>
        </div>
      )}
    </div>
  );
}

export function DetailDialog({ detail, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="detail-dialog"
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      <div className="detail-inner">
        <button autoFocus className="icon-button dialog-close" type="button" onClick={() => dialog.current.close()} aria-label="Cerrar detalles">
          <X size={20} />
        </button>
        <h2 id="detail-title">{detail.title}</h2>
        <p>{detail.details}</p>
        <a href="#contacto" className="button" onClick={() => dialog.current.close()}>Hablemos</a>
      </div>
    </dialog>
  );
}
