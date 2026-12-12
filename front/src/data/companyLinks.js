// Destinos conferidos no site Telmig e nas lojas oficiais em 22/10/2026.
export const companyLinks = {
  whatsapp: 'https://wa.me/553130987420',
  subscriberPortal: 'https://ixc.telmig.com.br/central_assinante_web/login',
  androidApp: 'https://play.google.com/store/apps/details?id=br.com.telmig.central',
  iosApp: 'https://apps.apple.com/br/app/sou-telmig/id6471980580',
  instagram: 'https://www.instagram.com/soutelmig/',
  facebook: 'https://www.facebook.com/telmigtelecom/',
}

export const whatsappLink = (message) => `${companyLinks.whatsapp}?text=${encodeURIComponent(message)}`
