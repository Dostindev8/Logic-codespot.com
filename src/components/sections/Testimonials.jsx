import { useState, useId } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { WHATSAPP_NUMBER } from '../../config/constants'
import SectionBackdrop from '../ui/SectionBackdrop'

const SERVICE_TYPES = [
  'Sistema de Facturación Fiscal',
  'Tienda E-commerce',
  'Página Web Corporativa',
  'Software a Medida / CRM / ERP',
  'Consultoría Tecnológica',
  'Otro',
]

function validate(d) {
  const e = {}
  if (!d.name.trim()) e.name = 'Nombre requerido'
  else if (d.name.trim().length < 3) e.name = 'Mínimo 3 caracteres'
  if (!d.email.trim()) e.email = 'Email requerido'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Email inválido'
  if (!d.phone.trim()) e.phone = 'Teléfono requerido'
  else if (!/^\+?[\d\s\-(). ]{7,}$/.test(d.phone)) e.phone = 'Teléfono inválido'
  if (!d.service) e.service = 'Selecciona un servicio'
  if (!d.description.trim()) e.description = 'Describe tu necesidad'
  else if (d.description.trim().length < 15) e.description = 'Mínimo 15 caracteres'
  if (!d.accepted) e.accepted = 'Debes aceptar las condiciones'
  return e
}

function FieldError({ msg }) {
  if (!msg) return null
  return (
    <span role="alert" style={{
      display: 'flex', alignItems: 'center', gap: '0.25rem',
      fontSize: '0.75rem', color: '#f87171', marginTop: '0.375rem',
    }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
      </svg>
      {msg}
    </span>
  )
}

export default function ContactForm() {
  const uid = useId()
  const [headerRef, headerVisible] = useScrollAnimation()
  const [formRef, formVisible] = useScrollAnimation({ threshold: 0.05 })

  const [data, setData] = useState({
    name: '', email: '', phone: '', service: '', description: '', accepted: false,
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(data)
    if (Object.keys(errs).length) {
      setErrors(errs)
      const firstKey = Object.keys(errs)[0]
      document.getElementById(`${uid}-${firstKey}`)?.focus()
      return
    }
    setStatus('sending')

    const msg =
      `🌟 *Solicitud de Servicio — Logic Code Spot*\n\n` +
      `👤 *Nombre:* ${data.name}\n` +
      `📧 *Email:* ${data.email}\n` +
      `📱 *Teléfono:* ${data.phone}\n` +
      `🛠 *Servicio:* ${data.service}\n\n` +
      `📝 *Descripción:*\n${data.description}\n\n` +
      `✅ _Enviado desde logicodespot.com_`

    setTimeout(() => {
      setStatus('sent')
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer',
      )
    }, 700)
  }

  return (
    <>
      <style>{`
        .cf-section {
          padding-top: clamp(100px,12vw,160px);
          padding-bottom: clamp(100px,12vw,160px);
          position: relative;
          overflow: hidden;
        }
        .cf-glow-a {
          position:absolute; pointer-events:none; border-radius:50%;
          top:-10%; left:-10%; width:600px; height:600px;
          background:radial-gradient(circle,rgba(59,130,246,0.07) 0%,transparent 65%);
          filter:blur(60px);
        }
        .cf-glow-b {
          position:absolute; pointer-events:none; border-radius:50%;
          bottom:-10%; right:-5%; width:500px; height:500px;
          background:radial-gradient(circle,rgba(16,185,129,0.06) 0%,transparent 65%);
          filter:blur(50px);
        }
        .cf-card {
          max-width: 760px;
          margin: 0 auto;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 2rem;
          padding: clamp(2.5rem,6vw,4rem) clamp(2rem,5vw,3.5rem);
          position: relative;
          overflow: hidden;
        }
        .cf-card::before {
          content:''; position:absolute; top:0; left:10%; right:10%; height:1px;
          background:linear-gradient(90deg,transparent,rgba(59,130,246,0.4),rgba(16,185,129,0.25),transparent);
        }
        .cf-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.75rem;
        }
        @media (min-width:600px) {
          .cf-grid { grid-template-columns: 1fr 1fr; }
          .cf-full  { grid-column: 1 / -1; }
        }
        .cf-label {
          display: block;
          font-size: 0.8125rem;
          font-weight: 600;
          font-family: var(--font-heading);
          color: rgba(255,255,255,0.68);
          margin-bottom: 0.45rem;
          letter-spacing: 0.02em;
        }
        .cf-input, .cf-select, .cf-textarea {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 12px;
          padding: 0.8125rem 1rem;
          color: #fff;
          font-size: 0.9375rem;
          font-family: inherit;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          outline: none;
          -webkit-appearance: none;
          appearance: none;
          box-sizing: border-box;
        }
        .cf-input::placeholder, .cf-textarea::placeholder { color: rgba(255,255,255,0.24); }
        .cf-select { cursor: pointer; }
        .cf-select option { background: var(--lcs-navy-900); color: #fff; }
        .cf-textarea { resize: vertical; min-height: 130px; line-height: 1.7; }
        .cf-input:focus, .cf-select:focus, .cf-textarea:focus {
          border-color: rgba(59,130,246,0.55);
          background: rgba(255,255,255,0.06);
          box-shadow: 0 0 0 3px rgba(59,130,246,0.12);
        }
        .cf-input.err, .cf-select.err, .cf-textarea.err {
          border-color: rgba(239,68,68,0.55);
          box-shadow: 0 0 0 3px rgba(239,68,68,0.09);
        }
        .cf-checkbox-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 1rem;
          border-radius: 12px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
        }
        .cf-checkbox-row:hover { background: rgba(255,255,255,0.04); border-color: rgba(59,130,246,0.2); }
        .cf-checkbox-row.err { border-color: rgba(239,68,68,0.4); }
        .cf-checkbox {
          width: 20px; height: 20px; min-width: 20px;
          border-radius: 6px;
          border: 2px solid rgba(255,255,255,0.22);
          background: transparent;
          cursor: pointer;
          appearance: none; -webkit-appearance: none;
          display: flex; align-items: center; justify-content: center;
          transition: border-color 0.2s, background 0.2s;
          margin-top: 1px;
          position: relative;
        }
        .cf-checkbox:checked {
          background: #3b82f6;
          border-color: #3b82f6;
        }
        .cf-checkbox:checked::after {
          content:'';
          position:absolute;
          width:5px; height:9px;
          border: 2px solid white;
          border-top: none; border-left: none;
          transform: rotate(45deg) translateY(-1px);
        }
        .cf-checkbox:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
        .cf-submit {
          display: flex; align-items: center; justify-content: center; gap: 0.625rem;
          width: 100%; min-height: 54px;
          background: linear-gradient(135deg,#25d366,#128c7e);
          color: #fff; font-weight: 700; font-size: 1rem;
          font-family: var(--font-heading);
          border: none; border-radius: 14px; cursor: pointer;
          box-shadow: 0 10px 32px rgba(37,211,102,0.3);
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s;
          position: relative; overflow: hidden;
        }
        .cf-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 16px 44px rgba(37,211,102,0.42); }
        .cf-submit:active:not(:disabled) { transform: translateY(0); }
        .cf-submit:disabled { opacity: 0.7; cursor: not-allowed; }
        .cf-submit-sending { animation: cf-spin 0.8s linear infinite; }
        @keyframes cf-spin { to { transform: rotate(360deg); } }
        .cf-success {
          text-align: center;
          padding: 3rem 1.5rem;
        }
        .cf-success-icon {
          width: 72px; height: 72px; border-radius: 50%;
          background: linear-gradient(135deg,rgba(37,211,102,0.15),rgba(16,185,129,0.08));
          border: 2px solid rgba(37,211,102,0.35);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 1.5rem;
          animation: cf-pop 0.45s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        @keyframes cf-pop { from { transform: scale(0); opacity:0; } to { transform:scale(1); opacity:1; } }
        .cf-trust-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 2.5rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .cf-trust-item {
          display: flex; align-items: center; gap: 0.5rem;
          font-size: 0.8125rem; color: rgba(255,255,255,0.52); font-weight: 500;
        }
      `}</style>

      <section id="cotizar" className="cf-section">
        <SectionBackdrop variant="contact" />
        <div className="cf-glow-a" aria-hidden="true" />
        <div className="cf-glow-b" aria-hidden="true" />

        <div className="container-xl relative z-10">

          {/* Header */}
          <div
            ref={headerRef}
            className={`text-center mb-24 sa ${headerVisible ? 'in' : ''}`}
          >
            <span className="section-eyebrow">Cotiza tu Proyecto</span>
            <h2 className="section-title">
              Cuéntanos qué
              <br className="hidden sm:block" /> necesitas
            </h2>
            <p className="section-desc">
              Completa el formulario y te contactaremos por WhatsApp en menos de 24 horas — sin compromiso.
            </p>
          </div>
          <br />

          {/* Form card */}
          <div
            ref={formRef}
            className={`cf-card sa ${formVisible ? 'in' : ''}`}
            aria-label="Formulario de cotización"
          >
            {status === 'sent' ? (
              <div className="cf-success">
                <div className="cf-success-icon">
                  <svg width="32" height="32" fill="none" stroke="#25d366" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginBottom: '0.75rem' }}>
                  ¡Mensaje listo!
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '40ch', margin: '0 auto 2rem' }}>
                  Tu solicitud se ha preparado. Se abrirá WhatsApp con todos los datos precargados para enviarlo directamente.
                </p>
                <button
                  className="btn-primary"
                  onClick={() => { setStatus('idle'); setData({ name:'',email:'',phone:'',service:'',description:'',accepted:false }) }}
                >
                  Nueva consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Formulario de cotización de servicios">
                <div className="cf-grid">

                  {/* Nombre */}
                  <div>
                    <label htmlFor={`${uid}-name`} className="cf-label">
                      Nombre completo <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                    </label>
                    <input
                      id={`${uid}-name`}
                      type="text"
                      autoComplete="name"
                      placeholder="Ej. Juan Pérez"
                      value={data.name}
                      onChange={set('name')}
                      className={`cf-input${errors.name ? ' err' : ''}`}
                      aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                      aria-invalid={!!errors.name}
                    />
                    <FieldError msg={errors.name} />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor={`${uid}-email`} className="cf-label">
                      Email <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                    </label>
                    <input
                      id={`${uid}-email`}
                      type="email"
                      autoComplete="email"
                      placeholder="correo@empresa.com"
                      value={data.email}
                      onChange={set('email')}
                      className={`cf-input${errors.email ? ' err' : ''}`}
                      aria-invalid={!!errors.email}
                    />
                    <FieldError msg={errors.email} />
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label htmlFor={`${uid}-phone`} className="cf-label">
                      Teléfono <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                    </label>
                    <input
                      id={`${uid}-phone`}
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 (849) 000-0000"
                      value={data.phone}
                      onChange={set('phone')}
                      className={`cf-input${errors.phone ? ' err' : ''}`}
                      aria-invalid={!!errors.phone}
                    />
                    <FieldError msg={errors.phone} />
                  </div>

                  {/* Tipo de servicio */}
                  <div>
                    <label htmlFor={`${uid}-service`} className="cf-label">
                      Tipo de servicio <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                    </label>
                    <select
                      id={`${uid}-service`}
                      value={data.service}
                      onChange={set('service')}
                      className={`cf-select${errors.service ? ' err' : ''}`}
                      aria-invalid={!!errors.service}
                    >
                      <option value="" disabled>Selecciona una opción…</option>
                      {SERVICE_TYPES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <FieldError msg={errors.service} />
                  </div>

                  {/* Descripción */}
                  <div className="cf-full">
                    <label htmlFor={`${uid}-description`} className="cf-label">
                      Descripción de la necesidad <span aria-hidden="true" style={{ color: '#f87171' }}>*</span>
                    </label>
                    <textarea
                      id={`${uid}-description`}
                      placeholder="Cuéntanos más sobre tu proyecto: qué necesitas, en qué plazo, cualquier detalle relevante…"
                      value={data.description}
                      onChange={set('description')}
                      className={`cf-textarea${errors.description ? ' err' : ''}`}
                      aria-invalid={!!errors.description}
                    />
                    <FieldError msg={errors.description} />
                  </div>

                  {/* Checkbox */}
                  <div className="cf-full">
                    <label className={`cf-checkbox-row${errors.accepted ? ' err' : ''}`}>
                      <input
                        id={`${uid}-accepted`}
                        type="checkbox"
                        checked={data.accepted}
                        onChange={set('accepted')}
                        className="cf-checkbox"
                        aria-invalid={!!errors.accepted}
                      />
                      <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, userSelect: 'none' }}>
                        Acepto que Logic Code Spot procese mis datos de contacto para responder a esta solicitud, 
                        la información no será compartida con terceros.
                      </span>
                    </label>
                    <FieldError msg={errors.accepted} />
                  </div>

                  {/* Submit */}
                  <div className="cf-full">
                    <button
                      type="submit"
                      className="cf-submit"
                      disabled={status === 'sending'}
                      aria-busy={status === 'sending'}
                    >
                      {status === 'sending' ? (
                        <>
                          <svg
                            className="cf-submit-sending"
                            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"
                          >
                            <path strokeLinecap="round" d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/>
                          </svg>
                          Preparando mensaje…
                        </>
                      ) : (
                        <>
                          <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                          </svg>
                          Enviar por WhatsApp
                        </>
                      )}
                    </button>
                  </div>

                </div>

                {/* Trust row */}
                <div className="cf-trust-row" aria-label="Garantías">
                  {[
                    { icon: '🔒', label: '100% Confidencial' },
                    { icon: '⚡', label: 'Respuesta en 24h' },
                    { icon: '🤝', label: 'Sin compromiso' },
                  ].map(({ icon, label }) => (
                    <div key={label} className="cf-trust-item">
                      <span aria-hidden="true">{icon}</span>
                      {label}
                    </div>
                  ))}
                </div>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  )
}
