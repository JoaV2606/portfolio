import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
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

export function PointerGlow() {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const scale = useMotionValue(1);
  const trailX = useSpring(x, { stiffness: 270, damping: 29, mass: 0.35 });
  const trailY = useSpring(y, { stiffness: 270, damping: 29, mass: 0.35 });
  const ringScale = useSpring(scale, { stiffness: 350, damping: 24 });

  useEffect(() => {
    if (reducedMotion) return;
    const mouse = matchMedia('(hover: hover) and (pointer: fine)');
    function follow(event) {
      if (!mouse.matches || event.pointerType !== 'mouse') return;
      x.set(event.clientX);
      y.set(event.clientY);
      opacity.set(1);
      scale.set(event.target.closest('a, button, input, textarea') ? 1.45 : 1);
    }
    function hide() {
      opacity.set(0);
    }

    window.addEventListener('pointermove', follow, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [reducedMotion, x, y, opacity, scale]);

  return (
    <motion.div className="pointer-glow" style={{ x: trailX, y: trailY, opacity }} aria-hidden="true">
      <motion.span style={{ scale: ringScale }} />
    </motion.div>
  );
}

export function SectionHeading({ id, eyebrow, title, accent, description }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id + '-titulo'}>{title} <span>{accent}</span></h2>
      <div className="heading-rule" aria-hidden="true" />
      {description && <p className="section-description">{description}</p>}
    </motion.div>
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
            transition={{ duration: 0.18, ease: 'easeOut' }}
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
