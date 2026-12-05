/** Official marketing contact + brand URLs — single source. Do not hardcode elsewhere. */

export const SITE_URL = 'https://www.logicodespot.com'
export const SITE_NAME = 'Logic Code Spot'
export const SITE_LEGAL_NAME = 'Logic Code Spot Software Solutions'

export const WHATSAPP_E164 = '18494737963'
export const WHATSAPP_NUMBER = WHATSAPP_E164
export const TELEFONO_VISIBLE = '+1 849-473-7963'
export const PHONE = TELEFONO_VISIBLE
export const PHONE_TEL = `tel:+${WHATSAPP_E164}`
export const PHONE_E164_DISPLAY = '+1-849-473-7963'

const WA_DEFAULT_TEXT = 'Hola Logic Code Spot, quiero información sobre un proyecto'

export function buildWhatsAppUrl(message = WA_DEFAULT_TEXT) {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = buildWhatsAppUrl()
export const WHATSAPP_HELLO = WHATSAPP_URL
export const WHATSAPP_FACTP = buildWhatsAppUrl(
  'Hola 👋 me interesa FactP. ¿Pueden darme precios y cómo empezar?',
)

export const FACTP_URL = 'https://factp.vercel.app/login'
export const EMAIL = 'logiccodespot@gmail.com'

export const INSTAGRAM_HANDLE = '@logicodespot'
export const INSTAGRAM_URL = 'https://www.instagram.com/logicodespot/'

export const LINKEDIN_URL = 'https://do.linkedin.com/in/dostin-santana-0138b6245'
export const BUSINESS_NAME = SITE_NAME
export const TAGLINE = 'Software Solutions'
