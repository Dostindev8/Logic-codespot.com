import { useState, useEffect, memo, useCallback } from 'react'
import { FiFileText, FiShoppingCart, FiGlobe, FiCpu } from 'react-icons/fi'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { WHATSAPP_HELLO } from '../../config/constants'
import SectionBackdrop from '../ui/SectionBackdrop'
import ShootingStars from '../ui/ShootingStars'
import ServiceIllustration from './ServiceIllustration'
import Stagger from '../motion/Stagger'

const services = [
  {
    Icon: FiFileText,
    kind: 'billing',
    title: 'Sistemas de Facturación',
    desc: 'Facturación electrónica conforme a la DGII. Reportes 606, 607 y 608 automáticos. Control total de tu negocio.',
    color: '#60a5fa',
    gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    features: ['NCF Electrónico', 'Reportes DGII', 'Multi-sucursal', 'Inventario'],
  },
  {
    Icon: FiShoppingCart,
    kind: 'shop',
    title: 'Tiendas E-commerce',
    desc: 'Tiendas online profesionales con carrito, pagos, inventario y panel admin. Vende 24/7 sin límites.',
    color: '#38bdf8',
    gradient: 'linear-gradient(135deg, #38bdf8, #0284c7)',
    features: ['Carrito de compras', 'Pasarela de pagos', 'Panel admin', 'SEO optimizado'],
  },
  {
    Icon: FiGlobe,
    kind: 'web',
    title: 'Páginas Web',
    desc: 'Sitios web premium, rápidos y optimizados para SEO. Diseños que convierten visitantes en clientes.',
    color: '#34d399',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    features: ['Diseño responsive', 'SEO avanzado', 'Velocidad optimizada', 'Analíticas'],
  },
  {
    Icon: FiCpu,
    kind: 'custom',
    title: 'Software a Medida',
    desc: 'Desarrollamos el sistema exacto que tu negocio necesita: CRM, ERP, dashboards y más.',
    color: '#fb923c',
    gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
    features: ['CRM personalizado', 'ERP empresarial', 'Dashboards', 'Integraciones API'],
  },
]

const ServiceIcon = memo(function ServiceIcon({ Icon, gradient, size = 52 }) {
  const iconSize = Math.round(size * 0.46)
  return (
    <div
      className="svc-icon-static"
      style={{
        width: size,
        height: size,
        borderRadius: 12,
        background: gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
      }}
    >
      <Icon size={iconSize} color="#fff" strokeWidth={1.75} aria-hidden="true" />
    </div>
  )
})

const AnimatedIcon = memo(function AnimatedIcon({ size = 52, iconSize = 36, gradient }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = (e) => { 
    e.preventDefault();
    e.stopPropagation(); 
    setFlipped(prev => !prev);
    // Dispara el evento global para la lluvia de meteoros
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('triggerMeteor'));
    }
  };
  return (
    <div 
      className={`icon-wrapper ${flipped ? 'flipped' : ''}`} 
      style={{ width: size, height: size, background: gradient || 'linear-gradient(135deg, #1a6ff0 0%, #00C896 100%)' }}
      onClick={toggle}
      onTouchEnd={toggle}
    >
      <div className="icon-inner">
        <div className="icon-face icon-front">
          <img src="/LCS.png" style={{ width: iconSize, height: iconSize, objectFit: 'contain', filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.3))' }} alt="Logic Code Spot" />
        </div>
        <div className="icon-face icon-back">
          <img src="/LCS.png" style={{ width: iconSize, height: iconSize, objectFit: 'contain', filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.3))' }} alt="Logic Code Spot" />
        </div>
      </div>
    </div>
  )
});

const MeteorShower = memo(function MeteorShower({ trigger }) {
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    if (trigger > 0) {
      const count = 15 + Math.floor(Math.random() * 10);
      const newMeteors = Array.from({ length: count }).map((_, i) => ({
        id: `meteor-${trigger}-${i}`,
        left: Math.random() * 120 - 10,
        top: Math.random() * -100,
        delay: Math.random() * 0.4,
        duration: 0.5 + Math.random() * 0.7,
        size: 0.5 + Math.random() * 2,
      }));
      setMeteors(newMeteors);
      
      const timer = setTimeout(() => {
        setMeteors([]);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  if (meteors.length === 0) return null;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {meteors.map(m => (
        <div key={m.id} style={{
          position: 'absolute',
          left: `${m.left}%`,
          top: `${m.top}px`,
          width: `${m.size}px`,
          height: `${m.size * 40}px`,
          background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(0,200,150,0) 100%)',
          borderRadius: '99px',
          boxShadow: '0 0 12px 2px rgba(0,200,150,0.5)',
          transform: 'rotate(-45deg)',
          animation: `meteorFall ${m.duration}s ease-in ${m.delay}s forwards`,
          opacity: 0,
        }} />
      ))}
    </div>
  );
});

const DetailPanel = memo(function DetailPanel({ service }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      key={service.title}
      initial={reduceMotion ? false : { opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="svc-detail-panel service-card active"
    >
      <div className="svc-detail-visual">
        <ServiceIllustration kind={service.kind} />
        <AnimatedIcon size={64} iconSize={44} gradient={service.gradient} />
      </div>
      <h3 className="svc-detail-title">{service.title}</h3>
      <p className="svc-detail-desc">
        {service.desc}
      </p>
      <div className="svc-detail-features">
        {service.features.map(f => (
          <span key={f} className="svc-feature-tag" style={{ borderColor: `${service.color}33`, color: service.color }}>
            {f}
          </span>
        ))}
      </div>
      <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn-green" style={{ marginTop: '2.5rem' }}>
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
        </svg>
        Consultar por WhatsApp
      </a>
    </motion.div>
  )
})

/* Mobile accordion item */
function AccordionItem({ service, isOpen, onToggle }) {
  const { Icon } = service
  return (
    <div className={`svc-accordion-item service-card ${isOpen ? 'active' : ''}`}>
      <button onClick={onToggle} className="svc-accordion-trigger" aria-expanded={isOpen}>
        <ServiceIcon Icon={Icon} gradient={service.gradient} size={44} />
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#fff', fontSize: '0.9375rem' }}>{service.title}</span>
        <svg style={{ width: 18, height: 18, color: 'rgba(255,255,255,0.5)', marginLeft: 'auto', flexShrink: 0,
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}>
            <div className="svc-accordion-body">
              <ServiceIllustration kind={service.kind} />
              <p style={{ fontSize: '0.875rem', lineHeight: 1.8, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{service.desc}</p>
              <div className="svc-detail-features">
                {service.features.map(f => (
                  <span key={f} className="svc-feature-tag" style={{ borderColor: `${service.color}33`, color: service.color }}>{f}</span>
                ))}
              </div>
              <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn-green" style={{ marginTop: '1.5rem', fontSize: '0.8125rem', padding: '0.7rem 1.5rem' }}>
                Consultar
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Services() {
  const [headerRef, headerVisible] = useScrollAnimation()
  const [active, setActive] = useState(0)
  const [openAccordion, setOpenAccordion] = useState(0)
  const [meteorTrigger, setMeteorTrigger] = useState(0)

  useEffect(() => {
    const handleMeteor = () => setMeteorTrigger(prev => prev + 1);
    window.addEventListener('triggerMeteor', handleMeteor);
    return () => window.removeEventListener('triggerMeteor', handleMeteor);
  }, []);

  const toggleAccordion = useCallback((i) => {
    setOpenAccordion(prev => prev === i ? null : i)
  }, [])

  return (
    <section id="servicios" className="section-spacing" style={{ position: 'relative', overflow: 'hidden' }}>
      <SectionBackdrop variant="services" />
      <ShootingStars />
      <MeteorShower trigger={meteorTrigger} />
      <style>{`
        /* --- BORDES LUMINICOS & SNAP EFFECT --- */
        .service-card {
          position: relative;
          border-radius: 16px;
          background: linear-gradient(135deg, #0d1b2e 0%, #0a1628 100%);
          background-clip: padding-box;
          border: 1px solid rgba(255,255,255,0.05);
          transition: transform 0.3s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.3s ease;
        }

        .service-card::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 17px;
          padding: 1px;
          background: linear-gradient(135deg, #00C896, #1a6ff0, #00C896);
          background-size: 200% 200%;
          animation: borderFlow 4s linear infinite;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

        .service-card:hover::before,
        .service-card.active::before {
          opacity: 1;
        }

        .service-card:hover,
        .service-card.active {
          box-shadow:
            0 0 20px rgba(0, 200, 150, 0.2),
            0 0 60px rgba(26, 111, 240, 0.15),
            0 12px 36px rgba(0, 0, 0, 0.42);
          transform: translateY(-4px);
        }
        @media (prefers-reduced-motion: reduce) {
          .service-card:hover,
          .service-card.active {
            transform: none;
          }
        }

        @keyframes borderFlow {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes meteorFall {
          0% { transform: rotate(-45deg) translate(0, 0); opacity: 1; }
          100% { transform: rotate(-45deg) translate(-1500px, 1500px); opacity: 0; }
        }

        /* --- ICON WRAPPER FLIP --- */
        .icon-wrapper {
          border-radius: 12px;
          background: linear-gradient(135deg, #1a6ff0 0%, #00C896 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 600px;
          cursor: pointer;
          flex-shrink: 0;
        }
        .icon-inner {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
          border-radius: 12px;
        }
        .icon-wrapper.flipped .icon-inner {
          transform: rotateY(180deg);
        }
        .icon-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .icon-front { background: transparent; }
        .icon-back {
          transform: rotateY(180deg);
          background: linear-gradient(135deg, #00C896, #1a6ff0);
        }

        /* --- LAYOUT RESPONSIVE --- */
        .svc-showcase { display: none; }
        .svc-mobile-accordion { display: flex; flex-direction: column; gap: 1.25rem; }
        @media (min-width: 768px) {
          .svc-showcase { display: grid; grid-template-columns: 1fr; gap: 3rem; align-items: start; }
          .svc-mobile-accordion { display: none; }
        }
        @media (min-width: 1024px) {
          .svc-showcase { grid-template-columns: 340px 1fr; gap: 2.5rem; align-items: start; }
          .svc-detail-sticky { position: sticky; top: calc(var(--header-h, 5rem) + 1rem); }
        }
        .svc-detail-visual { display: grid; gap: 1rem; margin-bottom: 1.25rem; position: relative; z-index: 10; }
        .svc-list-btn:focus-visible, .svc-accordion-trigger:focus-visible {
          outline: 2px solid #22d3ee;
          outline-offset: 3px;
        }
        @media (min-width: 1280px) {
          .svc-showcase { grid-template-columns: 380px 1fr; gap: 3rem; }
        }

        .typing-cursor {
          display: inline-block;
          width: 2px;
          margin-left: 4px;
          animation: blink 1s step-end infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }

        .svc-list { display: flex; flex-direction: column; gap: 1rem; }
        .svc-list-btn {
          display: flex; align-items: center; gap: 1.25rem;
          padding: 1.5rem;
          border: none;
          cursor: pointer; width: 100%; text-align: left;
          font-family: var(--font-heading);
        }
        
        .svc-detail-panel {
          padding: clamp(1.5rem, 4vw, 3rem); 
          border-radius: 24px;
          min-height: min(420px, auto);
        }
        .svc-detail-panel.service-card::before {
          border-radius: 25px;
        }
        
        .svc-detail-title {
          font-family: var(--font-heading); font-size: clamp(1.5rem, 3vw, 1.75rem); font-weight: 800;
          color: #fff; margin-bottom: 1.25rem;
        }
        .svc-detail-desc {
          font-size: 1.05rem; line-height: 1.9; letter-spacing: 0.03em; color: var(--text-muted); margin-bottom: 2rem;
        }
        .svc-detail-features { display: flex; flex-wrap: wrap; gap: 0.85rem; }
        .svc-feature-tag {
          font-size: 0.8rem; font-weight: 600; padding: 0.4rem 1rem;
          border-radius: 9999px; border: 1px solid; background: rgba(255,255,255,0.03);
          font-family: var(--font-heading);
        }
        .svc-accordion-item {
          border-radius: 16px; overflow: hidden;
        }
        .svc-accordion-trigger {
          display: flex; align-items: center; gap: 1rem; width: 100%;
          padding: 1.5rem; background: none; border: none; cursor: pointer; color: inherit;
        }
        .svc-accordion-body { padding: 0 1.5rem 1.5rem; }
        @media (max-width: 1279px) {
          .svc-shell { padding-right: max(5rem, calc(env(safe-area-inset-right, 0px) + 4.5rem)); }
        }
      `}</style>

      <div className="svc-shell w-full max-w-[1600px] px-6 lg:px-12 mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className={`text-center sa ${headerVisible ? 'in' : ''}`} style={{ marginBottom: 'clamp(2.5rem, 5vw, 5rem)' }}>
          <span className="section-eyebrow">NUESTROS SERVICIOS</span>
          <h2 className="section-title">
            Soluciones que se adaptan<br className="hidden sm:block" /> a{' '}
            <span className="gradient-text" style={{ fontStyle: 'italic' }}>tu negocio.</span>
          </h2>
          <p className="section-desc">
            Desde facturación fiscal hasta software empresarial — construimos lo que tu negocio necesita.
          </p>
        </div>

        {/* Desktop: Showcase */}
        <div className="svc-showcase">
          <Stagger className="svc-list">
            {services.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault()
                    setActive((i + 1) % services.length)
                  }
                  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault()
                    setActive((i - 1 + services.length) % services.length)
                  }
                }}
                aria-pressed={i === active}
                className={`svc-list-btn service-card ${i === active ? 'active' : ''}`}
              >
                <ServiceIcon Icon={s.Icon} gradient={s.gradient} size={52} />
                <div>
                  <p style={{ fontWeight: 700, color: '#fff', fontSize: '1rem', marginBottom: 4 }}>{s.title}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{s.features.slice(0, 2).join(' · ')}</p>
                </div>
              </button>
            ))}
          </Stagger>

          <div className="svc-detail-sticky">
            <AnimatePresence mode="wait">
              <DetailPanel service={services[active]} />
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile: Accordion */}
        <div className="svc-mobile-accordion">
          {services.map((s, i) => (
            <AccordionItem key={s.title} service={s} isOpen={openAccordion === i} onToggle={() => toggleAccordion(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
