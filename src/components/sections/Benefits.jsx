import { memo } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { WHATSAPP_HELLO } from '../../config/constants'
import SectionBackdrop from '../ui/SectionBackdrop'

const benefits = [
  { icon: '🇩🇴', title: 'Equipo 100% local', desc: 'Entendemos tu negocio y tu mercado. Automatizamos procesos.', color: '#3b82f6' },
  { icon: '⚡', title: 'Entrega rápida', desc: 'Proyectos listos en tiempo récord, sin demoras. Tu negocio no puede esperar.', color: '#f97316' },
  { icon: '🔒', title: 'Seguridad garantizada', desc: 'Tus datos y los de tus clientes siempre protegidos con encriptación de nivel empresarial.', color: '#10b981' },
  { icon: '🤝', title: 'Soporte activo 8am–5pm', desc: 'Disponibles por WhatsApp y correo de lunes a viernes, 8am a 5pm. Respondemos rápido.', color: '#3b82f6' },
  { icon: '📈', title: 'Escalable con tu negocio', desc: 'Nuestras soluciones crecen contigo, desde 1 hasta 50 usuarios sin cambiar de sistema.', color: '#0284c7' },
  { icon: '💎', title: 'Precio justo y transparente', desc: 'Sin costos ocultos, sabes exactamente qué pagas y qué recibes desde el primer día.', color: '#f59e0b' },
]

const clients = [
  { src: '/img/client-batallando.webp', alt: 'Batallando', bg: '#0a1a3a' },
  { src: '/img/client-goprize.webp', alt: 'GO PRIZE', bg: '#111111' },
  { src: null, alt: 'Cliente', letter: 'LC', bg: 'linear-gradient(135deg, #3b82f6, #34d399)' },
]

const ClientAvatar = memo(function ClientAvatar({ client, size = 36 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', border: '2px solid var(--lcs-navy-950)', overflow: 'hidden', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: client.bg }}>
      {client.src ? (
        <img src={client.src} alt={client.alt} width={size} height={size} loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          onError={(e) => { e.currentTarget.style.display = 'none'; if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = 'flex' }} />
      ) : null}
      <span style={{ display: client.src ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', fontSize: '0.6rem', fontWeight: 700, color: '#fff', background: client.bg, borderRadius: '50%' }}>
        {client.letter}
      </span>
    </div>
  )
})

function TimelineNode({ benefit, index, visible }) {
  return (
    <div className={`tl-node sa ${visible ? 'in' : ''}`} style={{ transitionDelay: `${index * 0.1}s` }}>
      <div className="tl-icon" style={{ background: `${benefit.color}18`, border: `1px solid ${benefit.color}33` }}>
        <span style={{ fontSize: '1.25rem' }}>{benefit.icon}</span>
      </div>
      <div className="tl-dot" style={{ background: benefit.color, boxShadow: `0 0 12px ${benefit.color}66` }} />
      <h4 className="tl-title">{benefit.title}</h4>
      <p className="tl-desc">{benefit.desc}</p>
    </div>
  )
}

export default function Benefits() {
  const [headerRef, headerVisible] = useScrollAnimation()

  return (
    <section id="beneficios" className="section-spacing" style={{ padding: 'clamp(6rem, 10vw, 9rem) 0', position: 'relative', overflow: 'hidden' }}>
      <SectionBackdrop variant="benefits" />
      <style>{`
        .tl-wrap { position: relative; overflow: visible; padding: 0.25rem 0 0; }
        .tl-track { display: grid; grid-template-columns: 1fr; gap: 0.85rem; }
        .tl-node {
          display: flex; flex-direction: column; align-items: flex-start; text-align: left;
          position: relative; z-index: 1; min-width: 0;
          padding: 1rem 1rem 1.05rem;
          border-radius: 1rem;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(8, 16, 36, 0.55);
        }
        .tl-icon {
          width: 48px; height: 48px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center; margin-bottom: 0.85rem;
        }
        .tl-dot { display: none; }
        .tl-title {
          font-family: var(--font-heading); font-size: 1.02rem; font-weight: 700;
          color: #fff; margin: 0 0 0.4rem; line-height: 1.3;
        }
        .tl-desc { font-size: 0.9rem; line-height: 1.55; color: var(--text-muted); margin: 0; }
        @media (min-width: 640px) {
          .tl-track { grid-template-columns: 1fr 1fr; gap: 1rem; }
        }
        @media (min-width: 1024px) {
          .tl-node { padding: 1.1rem 1.05rem 1.15rem; }
          .tl-title { font-size: 0.98rem; }
          .tl-desc { font-size: 0.86rem; }
        }
      `}</style>

      <div className="container-xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">
          {/* Left — Headline */}
          <div ref={headerRef} className={`sa ${headerVisible ? 'in' : ''}`}>
            <span className="section-eyebrow">¿Por qué elegirnos?</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#fff', marginTop: '1.5rem', marginBottom: '3rem' }}>
              Tecnología local<br />con estándares{' '}
              <span className="gradient-text">internacionales</span>
            </h2>
            <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--text-muted)', maxWidth: '46ch', marginBottom: '3rem' }}>
              No somos solo un proveedor — somos tu socio tecnológico. Cada decisión que tomamos está orientada al crecimiento de tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn-green">
                <svg style={{ width: 20, height: 20, flexShrink: 0 }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
                Hablar ahora
              </a>
              <a href="#servicios" className="btn-secondary">
                Ver servicios
                <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 mt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', marginLeft: 4 }}>
                {clients.map((c, i) => (
                  <div key={i} style={{ marginLeft: i === 0 ? 0 : -10, zIndex: clients.length - i }}>
                    <ClientAvatar client={c} size={38} />
                  </div>
                ))}
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#fff', fontFamily: 'var(--font-heading)' }}>+20 clientes confían en nosotros</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: 1 }}>En toda la República Dominicana</p>
              </div>
            </div>
          </div>

          {/* Right — Timeline */}
          <div className="tl-wrap">
            <div className="tl-track">
              {benefits.map((b, i) => (
                <TimelineNode key={b.title} benefit={b} index={i} visible={true} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}