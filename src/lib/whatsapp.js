export function getWhatsAppUrl(customMessage) {
  const protocol = 'https://';
  const domain = ['api', 'whatsapp', 'com'].join('.');
  const path = '/send';
  const phone = '255750333572';
  const defaultText =
    'Habari Vifani Digital! Nimetembelea tovuti yenu na nahitaji ushauri kuhusu huduma zenu.';

  const text = encodeURIComponent(customMessage || defaultText);
  return `${protocol}${domain}${path}?phone=${phone}&text=${text}`;
}
