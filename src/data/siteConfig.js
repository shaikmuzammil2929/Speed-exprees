export const SITE_CONFIG = {
  brandName: 'SMALL EXPRESS',
  tagline: 'International Courier Box & Cargo Service',
  address: {
    line1: 'H. No. 1-11-157, Shamlal Building,',
    line2: 'Near Marvel School, Begumpet,',
    cityPin: 'Hyderabad-500016.',
    full: 'H. No. 1-11-157, Shamlal Building, Near Marvel School, Begumpet, Hyderabad-500016.',
  },
  phones: [
    { label: 'Contact Number', display: '+91 9912000883', tel: '+919912000883' },
    { label: 'Alternative Number', display: '+91 9703692326', tel: '+919703692326' },
  ],
  whatsappNumber: '919912000883',
  defaultWhatsappMessage:
    'Hello Small Express, I would like to enquire about your international courier service. Please share the available destinations, pricing and pickup details.',
  socialLinks: {
    facebook: 'https://www.facebook.com/',
    youtube: 'https://www.youtube.com/',
    instagram: 'https://www.instagram.com/smallexpress2326?utm_source=qr&cnvx=MTdyMXZvYzM4ZGYzMw==',
    linkedin: 'https://www.linkedin.com/',
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Small+Express+H+No+1-11-157+Shamlal+Building+Begumpet+Hyderabad+500016',
};

export function getWhatsAppUrl(customMessage) {
  const msg = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
