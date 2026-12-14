export const SITE_CONTACT = {
  callCenter: { label: '(04) 240 4650', tel: '+59342404650' },
  emergency: { label: '(04) 240 4650', tel: '+59342404650' },
  mobile: { label: '098 334 2724', tel: '+593983342724' },
  whatsapp: { label: '098 089 2296', url: 'https://wa.me/593980892296' },
  email: { info: 'info@hospitalsantamaria.com.ec', dataProtection: 'delegadolopdp@hospitalsantamaria.com.ec' },
  social: {
    facebook: 'https://www.facebook.com/hospitalsantamariaec',
    instagram: 'https://www.instagram.com/hospitalsantamariaec/',
    tiktok: 'https://www.tiktok.com/@hospitalsantamariaec',
    linkedin: 'https://www.linkedin.com/company/hospital-santamaria',
    youtube: 'https://www.youtube.com/@hospitalsantamariaec',
    x: 'https://x.com/HospiSantamaria',
  },
  address: 'Lorenzo de Garaycoa 3209, Guayaquil, EC',
  city: 'Guayaquil, Ecuador',
  hours: 'Lunes a viernes, 7:30 a 17:00',
} as const

export const telHref = (tel: string) => `tel:${tel}`
export const mailHref = (email: string) => `mailto:${email}`
export const legacyCallCenterLabel = SITE_CONTACT.callCenter.label.replace(/[()]/g, '').replace(/(\d{3}) (\d{4})$/, '$1$2')
