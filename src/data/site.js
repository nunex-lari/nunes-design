// Informações gerais do site.
export const site = {
  nome: 'Nunes Design',
  email: 'design.nuness@gmail.com',
  telefone: '(11) 99373-1828',
  whatsapp: '5511993731828', // DDI + DDD + número, só dígitos
  instagram: '@nunesdesign.png',
  instagramUrl: 'https://instagram.com/nunesdesign.png',
}

export const whatsappLink = (msg = 'Olá! Vi seu portfólio e quero conversar sobre um projeto.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`
