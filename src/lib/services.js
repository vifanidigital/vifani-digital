// src/lib/services.js

function deepFreeze(obj) {
  Object.keys(obj).forEach((prop) => {
    if (typeof obj[prop] === 'object' && obj[prop] !== null) {
      deepFreeze(obj[prop]);
    }
  });
  return Object.freeze(obj);
}

const rawServicesData = {
  packages: [
    {
      id: 'starter-landing-page',
      name: 'Starter Landing Page',
      category: 'web',
      price: 'TZS 350,000',
      numericPrice: 350000,
      highlight: false,
      en: {
        period: 'One-time payment',
        delivery: '2 - 3 Days',
        desc: 'A modern single-page website for online visibility and receiving client inquiries directly via WhatsApp.',
        features: [
          'Modern Single-Page Design (Mobile Responsive)',
          'Domain Registration (.co.tz / .com) for 1 Year',
          '3 Corporate Business Emails (@company.co.tz)',
          'WhatsApp Direct Button & Contact Form',
          'Free Google Business Profile (Maps) Setup',
          'Free SSL Security Certificate (HTTPS)',
        ],
      },
      sw: {
        period: 'Malipo ya mara moja',
        delivery: 'Siku 2 - 3',
        desc: 'Tovuti ya ukurasa mmoja wa kisasa kwa ajili ya kujitangaza na kupokea wateja WhatsApp.',
        features: [
          'Ukurasa mmoja wa kisasa (Mobile Responsive)',
          'Usajili wa Domain (.co.tz / .com) mwaka 1',
          'Business Emails 3 za kiofisi (@kampuni.co.tz)',
          'Kitufe cha WhatsApp Direct & Fomu ya Mawasiliano',
          'Usajili wa Google Business Profile (Maps) bure',
          'Cheti cha Usalama (SSL / HTTPS) bure',
        ],
      },
    },
    {
      id: 'business-pro-website',
      name: 'Business Pro Website',
      category: 'web',
      price: 'TZS 750,000',
      numericPrice: 750000,
      highlight: true,
      en: {
        period: 'Starting from (Complete Bundle)',
        delivery: '4 - 7 Days',
        desc: 'A full multi-page corporate website for companies, schools, churches, or hotels with automated email replies.',
        features: [
          '5 to 8 Modern Responsive Pages (Next.js / WordPress)',
          '10 Corporate Business Emails (@company.co.tz)',
          'Smart Contact Form with Auto-Reply Email',
          'Local SEO Optimization to Rank on Google',
          'Social Media & Google Maps Integration',
          '3 Months Free Technical Support',
        ],
      },
      sw: {
        period: 'Kuanzia (Kifurushi Kamili)',
        delivery: 'Siku 4 - 7',
        desc: 'Tovuti kamili ya kampuni, shule, kanisa, au hoteli yenye kurasa nyingi na mfumo wa email.',
        features: [
          'Kurasa 5 hadi 8 za kisasa (Next.js / WordPress)',
          'Business Emails 10 za kiofisi (@kampuni.co.tz)',
          'Fomu ya mawasiliano yenye Auto-Reply Email',
          'Local SEO kupatikana kirahisi kwenye Google',
          'Kuunganishwa na Mitandao ya Kijamii & Google Maps',
          'Msaada wa kiufundi (Support) miezi 3 bure',
        ],
      },
    },
    {
      id: 'ecommerce-online-store',
      name: 'E-Commerce & Online Store',
      category: 'web',
      price: 'TZS 1,200,000',
      numericPrice: 1200000,
      highlight: false,
      en: {
        period: 'Starting from',
        delivery: '7 - 12 Days',
        desc: 'A complete online store with product catalog management, order tracking, and mobile money payments.',
        features: [
          'Unlimited Product Upload & Order Management',
          'M-Pesa, Mixx by Yas & AzamPay Integration',
          'Automated Receipts via Email & SMS',
          'Admin Sales & Customer Analytics Dashboard',
          'Hands-on Training to Manage Your Store',
          '3 Months Free Technical Support',
        ],
      },
      sw: {
        period: 'Kuanzia',
        delivery: 'Siku 7 - 12',
        desc: 'Duka la mtandaoni lenye mfumo wa kuweka bidhaa, kusimamia oda, na kupokea malipo ya simu.',
        features: [
          'Mfumo wa kupakia bidhaa zisizo na kikomo',
          'Malipo ya M-Pesa, Mixx by Yas & AzamPay',
          'Risiti za kiotomatiki kwa Email & SMS',
          'Dashboard ya kusimamia mauzo na wateja',
          'Mafunzo ya jinsi ya kuendesha duka lako',
          'Msaada wa kiufundi (Support) miezi 3 bure',
        ],
      },
    },
    {
      id: 'google-profile-email',
      name: 'Google Profile & Business Email',
      category: 'systems',
      price: 'TZS 150,000',
      numericPrice: 150000,
      highlight: false,
      en: {
        period: 'One-time payment',
        delivery: '24 Hours',
        desc: 'Ideal for shops, clinics, and offices wanting to appear on Google Maps and use professional emails.',
        features: [
          'Google Business Profile Setup & Verification',
          '3 Corporate Emails (@company.co.tz)',
          'Domain Registration (.co.tz / .com) for 1 Year',
          'Local SEO Guide to Get Customer Reviews',
        ],
      },
      sw: {
        period: 'Malipo ya mara moja',
        delivery: 'Masaa 24',
        desc: 'Kwa maduka, kliniki, na ofisi zinazotaka kuonekana Google Maps na kutumia email za kiofisi.',
        features: [
          'Usajili & Uhakiki wa Google Business Profile',
          'Barua pepe 3 za kiofisi (@kampuni.co.tz)',
          'Usajili wa Domain (.co.tz au .com) mwaka 1',
          'Ushauri wa kupata Reviews za wateja',
        ],
      },
    },
    {
      id: 'custom-system-fintech',
      name: 'Custom System & FinTech API',
      category: 'systems',
      price: 'TZS 1,500,000+',
      numericPrice: 1500000,
      highlight: false,
      en: {
        period: 'Based on system scope',
        delivery: '2 - 4 Weeks',
        desc: 'Custom management systems for schools, Vikoba, or integrating mobile money & SMS APIs into existing apps.',
        features: [
          'School, Vikoba, SACCOS, or POS Systems',
          'Mobile Money Push (USSD/STK) Integration',
          'Bulk SMS Integration (NextSMS / Africa’s Talking)',
          'Admin Dashboard & Financial Reports',
          'Dedicated Cloud VPS & Daily Backups',
        ],
      },
      sw: {
        period: 'Kulingana na ukubwa wa mfumo',
        delivery: 'Wiki 2 - 4',
        desc: 'Mifumo maalum ya usimamizi wa shule, vikoba, au kuunganisha malipo ya simu kwenye mfumo wako.',
        features: [
          'Mifumo ya Shule, Vikoba, SACCOS au Duka (POS)',
          'Mobile Money Push (USSD/STK) Integration',
          'Bulk SMS Integration (NextSMS / Africa’s Talking)',
          'Dashboard ya Admin na Ripoti za Fedha',
          'Seva imara (Ubuntu VPS) na Backups za kila siku',
        ],
      },
    },
    {
      id: 'it-support-hotspot',
      name: 'IT Support & Wi-Fi Hotspot',
      category: 'systems',
      price: 'TZS 250,000+',
      numericPrice: 250000,
      highlight: false,
      en: {
        period: 'Per project / Monthly retainer',
        delivery: 'Fast Dispatch',
        desc: 'Office technical support, networking, CCTV cameras, and voucher-based Wi-Fi hotspot billing systems.',
        features: [
          'MikroTik Hotspot Billing (Sell Wi-Fi via Vouchers)',
          'CCTV IP Camera Installation & Networking',
          'Computer, Windows & Printer Troubleshooting',
          'Monthly IT Maintenance Retainer Contracts',
        ],
      },
      sw: {
        period: 'Kwa mradi / Mkataba wa mwezi',
        delivery: 'Huduma ya Haraka',
        desc: 'Huduma za kiufundi za ofisi, mitandao, kamera za ulinzi, na mifumo ya kuuza Wi-Fi kwa vocha.',
        features: [
          'MikroTik Hotspot Billing (Kuuza Wi-Fi kwa vocha)',
          'Ufungaji wa CCTV IP Cameras & Networking',
          'Matengenezo ya Kompyuta, Windows & Printers',
          'Mkataba wa usaidizi wa IT kila mwezi (Retainer)',
        ],
      },
    },
    {
      id: 'ai-website-chatbot',
      name: 'AI Website Chatbot & Assistant',
      category: 'systems',
      price: 'TZS 450,000',
      numericPrice: 450000,
      highlight: false,
      en: {
        period: 'Setup + TZS 75,000/mo AI Care',
        delivery: '2 - 3 Days',
        desc: 'Integrate a smart 24/7 AI Assistant into your website trained on your business info to answer customers in Swahili & English.',
        features: [
          'Custom AI Trained on Your Prices, FAQs & Services',
          '24/7 Instant Replies in Swahili & English',
          'Lead Capture & Direct Handoff to WhatsApp',
          'Works on Any Website (Next.js, WordPress, HTML)',
        ],
      },
      sw: {
        period: 'Ufungaji + TZS 75,000/mwezi (AI)',
        delivery: 'Siku 2 - 3',
        desc: 'Unganisha tovuti yako na msaidizi wa AI anayejibu maswali ya wateja saa 24 (Kiswahili & Kiingereza) kwa kutumia taarifa za biashara yako.',
        features: [
          'AI Inayofunzwa Bei, Huduma & Taarifa za Kampuni Yako',
          'Inajibu Wateja Saa 24 kwa Kiswahili na Kiingereza',
          'Inakusanya Namba za Wateja & Kuwapeleka WhatsApp',
          'Inafanya Kazi Kwenye Tovuti Yoyote (Next.js, WordPress)',
        ],
      },
    },
    {
      id: 'whatsapp-business-bot',
      name: 'WhatsApp Business Automation Bot',
      category: 'systems',
      price: 'TZS 380,000',
      numericPrice: 380000,
      highlight: false,
      en: {
        period: 'Setup + TZS 60,000/mo',
        delivery: '2 - 4 Days',
        desc: 'Automate your company WhatsApp to reply instantly with menus, prices, order tracking, and automated customer notifications.',
        features: [
          '24/7 Automated Menu & Instant Price Replies',
          'Bulk WhatsApp Campaign & Notification Setup',
          'Integration with Your Website or Payment System',
          'Multi-Agent Support on One Business Number',
        ],
      },
      sw: {
        period: 'Ufungaji + TZS 60,000/mwezi',
        delivery: 'Siku 2 - 4',
        desc: 'Geuza WhatsApp ya biashara yako iwe mfumo unaojibu wateja papo hapo, kutoa orodha ya bei, na kutuma taarifa kiotomatiki.',
        features: [
          'Menyu ya Kiotomatiki & Majibu ya Bei Saa 24',
          'Mfumo wa Kutuma Taarifa kwa Wateja Wengi (Broadcast)',
          'Kuunganishwa na Tovuti au Mfumo Wako wa Malipo',
          'Wahudumu Wengi Kutumia Namba Moja ya Kampuni',
        ],
      },
    },
    {
      id: 'cloud-vps-management',
      name: 'Cloud VPS & Server Management',
      category: 'systems',
      price: 'TZS 250,000',
      numericPrice: 250000,
      highlight: false,
      en: {
        period: 'Setup + TZS 80,000/mo Care',
        delivery: '24 Hours',
        desc: 'Professional Linux VPS deployment, SSL security hardening, database optimization, and automated daily cloud backups.',
        features: [
          'Ubuntu/Linux VPS Setup (Node.js, PHP, Docker)',
          'Firewall Security & Auto-Renewing SSL Certificates',
          'Automated Daily Off-Site Database Backups',
          '24/7 Server Uptime Monitoring & Optimization',
        ],
      },
      sw: {
        period: 'Ufungaji + TZS 80,000/mwezi',
        delivery: 'Masaa 24',
        desc: 'Usanidi wa seva za kisasa (Linux VPS), ulinzi mkali (Firewall & SSL), na mfumo wa kuhifadhi nakala (Automated Daily Backups).',
        features: [
          'Usanidi wa Seva za Linux (Node.js, PHP, AzuraCast)',
          'Ulinzi wa Firewall & Vyeti vya Usalama (SSL)',
          'Uhifadhi wa Nakala za Data Kila Siku (Auto Backups)',
          'Ufuatiliaji wa Kasi na Usalama wa Seva Saa 24',
        ],
      },
    },
  ],

  comparisonRows: [
    {
      en: { feature: 'Number of Pages', starter: '1 Page', pro: '5 - 8 Pages', ecom: '10+ Pages & Store' },
      sw: { feature: 'Idadi ya Kurasa', starter: 'Ukurasa 1', pro: 'Kurasa 5 - 8', ecom: 'Kurasa 10+ & Duka' },
    },
    {
      en: { feature: 'Free Domain (.co.tz / .com) 1 Year', starter: true, pro: true, ecom: true },
      sw: { feature: 'Domain (.co.tz / .com) Bure Mwaka 1', starter: true, pro: true, ecom: true },
    },
    {
      en: { feature: 'Business Emails (@yourcompany)', starter: '3 Emails', pro: '10 Emails', ecom: '15 Emails' },
      sw: { feature: 'Business Emails (@kampuniyako)', starter: '3 Emails', pro: '10 Emails', ecom: '15 Emails' },
    },
    {
      en: { feature: 'Google Business Profile Setup', starter: true, pro: true, ecom: true },
      sw: { feature: 'Google Business Profile Setup', starter: true, pro: true, ecom: true },
    },
    {
      en: { feature: 'WhatsApp Direct & Contact Form', starter: true, pro: true, ecom: true },
      sw: { feature: 'WhatsApp Direct & Contact Form', starter: true, pro: true, ecom: true },
    },
    {
      en: { feature: 'Auto-Reply Email to Clients', starter: false, pro: true, ecom: true },
      sw: { feature: 'Auto-Reply Email kwa Wateja', starter: false, pro: true, ecom: true },
    },
    {
      en: { feature: 'M-Pesa / Mixx / AzamPay Payments', starter: false, pro: 'Optional (Add-on)', ecom: true },
      sw: { feature: 'Malipo ya M-Pesa / Mixx / AzamPay', starter: false, pro: 'Hiari (Add-on)', ecom: true },
    },
    {
      en: { feature: 'Product & Order Admin Dashboard', starter: false, pro: false, ecom: true },
      sw: { feature: 'Mfumo wa Kusimamia Bidhaa (Admin)', starter: false, pro: false, ecom: true },
    },
    {
      en: { feature: 'Free Technical Support', starter: '1 Month', pro: '3 Months', ecom: '3 Months' },
      sw: { feature: 'Msaada wa Kiufundi (Free Support)', starter: 'Mwezi 1', pro: 'Miezi 3', ecom: 'Miezi 3' },
    },
  ],

  addons: [
    {
      id: 'domain-registration',
      iconType: 'globe',
      en: {
        title: 'Domain Registration (.co.tz / .com)',
        price: 'TZS 45,000 / year',
        desc: 'Your official online business address registered under your full ownership.',
      },
      sw: {
        title: 'Usajili wa Domain (.co.tz / .com)',
        price: 'TZS 45,000 / mwaka',
        desc: 'Jina rasmi la biashara yako mtandaoni linalosajiliwa kwa umiliki wako.',
      },
    },
    {
      id: 'bulk-sms',
      iconType: 'message',
      en: {
        title: 'Bulk SMS Integration',
        price: 'TZS 180,000 (Setup)',
        desc: 'Send automated SMS alerts and receipts with your company Sender ID.',
      },
      sw: {
        title: 'Bulk SMS Integration',
        price: 'TZS 180,000 (Setup)',
        desc: 'Tuma SMS zenye jina la kampuni yako (Sender ID) kwa wateja wako kiotomatiki.',
      },
    },
    {
      id: 'cloud-vps',
      iconType: 'server',
      en: {
        title: 'Cloud VPS Hosting & SSL',
        price: 'TZS 220,000 / year',
        desc: 'High-speed, secure cloud server hosting for your websites and systems.',
      },
      sw: {
        title: 'Cloud VPS Hosting & SSL',
        price: 'TZS 220,000 / mwaka',
        desc: 'Uhifadhi wa tovuti na mifumo yako kwenye seva zenye kasi na usalama wa hali ya juu.',
      },
    },
    {
      id: 'care-plan',
      iconType: 'wrench',
      en: {
        title: 'Monthly Care & Maintenance',
        price: 'TZS 75,000 / month',
        desc: 'Content updates, security monitoring, backups, and ongoing technical support.',
      },
      sw: {
        title: 'Matengenezo ya Kila Mwezi (Care Plan)',
        price: 'TZS 75,000 / mwezi',
        desc: 'Maboresho ya maudhui, ulinzi wa tovuti, backups, na usaidizi wa kiufundi muda wote.',
      },
    },
  ],
};

export function sanitizeServiceParam(value) {
  if (!value || typeof value !== 'string') return '';
  return value.replace(/[<>"'`;]/g, '').trim().slice(0, 100);
}

export function getServiceById(id) {
  const cleanId = sanitizeServiceParam(id).toLowerCase();
  return servicesData.packages.find((pkg) => pkg.id === cleanId) || null;
}

export const servicesData = deepFreeze(rawServicesData);

export function getServiceByName(name) {
  const cleanName = sanitizeServiceParam(name).toLowerCase();
  return servicesData.packages.find((pkg) => pkg.name.toLowerCase() === cleanName) || null;
}

export const EXTRA_CONTACT_SERVICES = deepFreeze([
  {
    name: 'Matumizi ya Vifani Jamii (Vikoba SaaS)',
    labelEn: 'Use Vifani Jamii Platform (Vikoba SaaS)',
    labelSw: 'Matumizi ya Vifani Jamii (Vikoba SaaS)',
    sw: 'Habari Vifani Digital, tunahitaji kusajili kikundi chetu kwenye mfumo wa Vifani Jamii kwa makubaliano. Idadi ya wanachama wetu ni takriban: ',
    en: 'Hello Vifani Digital, we would like to register our group on the Vifani Jamii platform under flexible terms. Our approximate member count is: ',
  },
  {
    name: 'Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)',
    labelEn: 'Use Vifani Wi-Fi Hotspot System (SaaS)',
    labelSw: 'Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)',
    sw: 'Habari Vifani Digital, nahitaji kutumia mfumo wenu wa kuuza Wi-Fi kwa vocha (Hotspot Billing) kwa makubaliano. Eneo langu lipo: ',
    en: 'Hello Vifani Digital, I would like to use your voucher-based Wi-Fi Hotspot Billing system under flexible terms. My location is: ',
  },
  {
    name: 'Huduma Nyingine Maalum',
    labelEn: 'Other Custom Service',
    labelSw: 'Huduma Nyingine Maalum',
    sw: 'Habari Vifani Digital, nahitaji ushauri na huduma maalum kuhusu: ',
    en: 'Hello Vifani Digital, I need consultation and custom service regarding: ',
  },
]);
