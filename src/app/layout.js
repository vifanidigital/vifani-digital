import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { LanguageProvider } from '@/context/LanguageContext';

const seoKeywords = [
  'Vifani',
  'Vifani Digital',
  'Vifani Digital Tanzania',
  'Vifani Digital Iringa',
  'Vifani IT Solutions',
  'Vifani Software',
  'Vifani Jamii',
  'Vifani Wi-Fi',
  'vifanidigital.com',
  'Website Development Tanzania',
  'Web Design Tanzania',
  'Website Designers in Tanzania',
  'Affordable Website Design Tanzania',
  'Corporate Website Tanzania',
  'E-Commerce Website Tanzania',
  'Online Store Development Tanzania',
  'School Website Design Tanzania',
  'Hotel Website Design Tanzania',
  'Church Website Tanzania',
  'NGO Website Development Tanzania',
  'Next.js Developer Tanzania',
  'React Developer Tanzania',
  'WordPress Website Tanzania',
  'Kutengeneza Website Tanzania',
  'Watengenezaji wa Website Tanzania',
  'Bei ya Kutengeneza Website Tanzania',
  'Gharama za Kutengeneza Tovuti Tanzania',
  'Tovuti za Kibiashara Tanzania',
  'Tovuti za Shule na Taasisi',
  'Duka la Mtandaoni Tanzania',
  'Mtaalamu wa Website Tanzania',
  'AI Chatbot Tanzania',
  'AI Website Chatbot Tanzania',
  'AI Customer Support Bot Tanzania',
  'WhatsApp Business Bot Tanzania',
  'WhatsApp Automation Tanzania',
  'WhatsApp API Integration Tanzania',
  'Swahili AI Chatbot',
  'Business Automation Tanzania',
  'AI Assistant for Business Tanzania',
  'AI Chatbot ya Kiswahili',
  'WhatsApp Bot ya Biashara Tanzania',
  'Mfumo wa Kujibu Wateja Kiotomatiki WhatsApp',
  'Msaidizi wa AI Kwenye Tovuti',
  'M-Pesa API Integration Tanzania',
  'Vodacom M-Pesa STK Push Integration',
  'Mixx by Yas API Integration',
  'Tigo Pesa API Integration Tanzania',
  'Airtel Money API Integration Tanzania',
  'AzamPay Integration Tanzania',
  'Mobile Money Payment Gateway Tanzania',
  'Bulk SMS Integration Tanzania',
  'NextSMS Integration Tanzania',
  'Africas Talking SMS Tanzania',
  'Custom Software Development Tanzania',
  'Vikoba Management System Tanzania',
  'SACCOS Software Tanzania',
  'Microfinance Software Tanzania',
  'School Management System Tanzania',
  'POS System Tanzania',
  'Mifumo ya Malipo ya Simu Tanzania',
  'Kuunganisha M-Pesa Kwenye Website',
  'Mfumo wa Vikoba Kidijitali',
  'Mfumo wa Kutunza Hesabu za Kikoba',
  'Mfumo wa Kusimamia Shule Tanzania',
  'Mfumo wa Mauzo Dukani POS',
  'Kutuma Bulk SMS Zenye Jina la Kampuni',
  'Domain Registration Tanzania',
  'Register .co.tz Domain',
  'Register .or.tz Domain',
  'Business Email Registration Tanzania',
  'Corporate Email Hosting Tanzania',
  'Google Business Profile Setup Tanzania',
  'Google Maps Business Listing Tanzania',
  'Local SEO Services Tanzania',
  'Usajili wa Domain .co.tz',
  'Barua Pepe za Kiofisi Tanzania',
  'Email za Kampuni Tanzania',
  'Kuweka Biashara Google Maps',
  'Kupandisha Tovuti Google SEO',
  'Cloud VPS Hosting Tanzania',
  'Linux Server Management Tanzania',
  'Ubuntu VPS Setup Tanzania',
  'SSL Certificate Installation Tanzania',
  'MikroTik Hotspot Billing System Tanzania',
  'Wi-Fi Voucher Billing System Tanzania',
  'Captive Portal Setup MikroTik',
  'IT Support Services Tanzania',
  'CCTV Camera Installation Iringa',
  'Office Networking Setup Tanzania',
  'Mfumo wa Kuuza Wi-Fi kwa Vocha',
  'MikroTik Hotspot Tanzania',
  'Huduma za IT Support Tanzania',
  'Ufungaji wa Kamera za Ulinzi CCTV',
  'Matengenezo ya Kompyuta na Mitandao',
  'Web Design Iringa',
  'Software Company Iringa',
  'IT Support Iringa',
  'Website Development Dar es Salaam',
  'Software Development Dar es Salaam',
  'Web Design Arusha',
  'Web Design Mwanza',
  'Web Design Dodoma',
  'Web Design Mbeya',
  'Web Design Morogoro',
  'Web Design Tanga',
  'Web Design Zanzibar',
  'Watengenezaji wa Website Iringa',
  'Watengenezaji wa Website Dar es Salaam',
  'Watengenezaji wa Website Dodoma',
  'Watengenezaji wa Website Arusha',
  'Watengenezaji wa Website Mwanza',
  'Watengenezaji wa Website Mbeya',
];
export const metadata = {
  metadataBase: new URL('https://vifanidigital.com'),
  title: {
    default: 'Vifani Digital | Kutengeneza Website, AI Bots, Mifumo & IT Solutions Tanzania',
    template: '%s | Vifani Digital Tanzania',
  },
  description:
    'Vifani Digital (Iringa & Tanzania nzima) tunatengeneza Tovuti za kisasa (Websites & E-Commerce), AI Chatbots, WhatsApp Bots, Mifumo ya Vikoba (Vifani Jamii), Malipo ya M-Pesa & AzamPay, Business Emails, Google Maps, Cloud VPS, na MikroTik Wi-Fi Hotspot.',
  keywords: seoKeywords,
  authors: [{ name: 'Vifani Digital', url: 'https://vifanidigital.com' }],
  creator: 'Vifani Digital',
  publisher: 'Vifani Digital',
  applicationName: 'Vifani Digital',
  category: 'Technology & Software Development',
  alternates: {
    canonical: 'https://vifanidigital.com',
    languages: {
      'sw-TZ': 'https://vifanidigital.com',
      'en-TZ': 'https://vifanidigital.com',
    },
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Vifani Digital | Websites, AI Bots, M-Pesa Systems & IT Solutions Tanzania',
    description:
      'Tunajenga Tovuti za Kibiashara, AI Chatbots, WhatsApp Automation, Mifumo ya Vikoba, Malipo ya M-Pesa/AzamPay, Business Emails na Cloud VPS Iringa na Tanzania nzima.',
    url: 'https://vifanidigital.com',
    siteName: 'Vifani Digital',
    locale: 'sw_TZ',
    alternateLocale: ['en_US', 'en_TZ'],
    type: 'website',
    images: [
      {
        url: 'https://vifanidigital.com',
        width: 800,
        height: 800,
        alt: 'Vifani Digital - Software, AI & IT Solutions Tanzania',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vifani Digital | Software, AI Bots & Web Development Tanzania',
    description:
      'Websites, E-Commerce, AI Chatbots, WhatsApp Bots, M-Pesa/AzamPay API, Business Emails & IT Support across Tanzania.',
    images: ['https://vifanidigital.com'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};
export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': 'https://vifanidigital.com',
        name: 'Vifani Digital',
        alternateName: ['Vifani', 'Vifani Digital Tanzania', 'Vifani IT Solutions'],
        url: 'https://vifanidigital.com',
        logo: 'https://vifanidigital.com',
        image: 'https://vifanidigital.com',
        description:
          'BRELA-registered software, web development, AI automation, mobile money integration, and IT infrastructure company serving Iringa and all of Tanzania.',
        telephone: '+255750333572',
        email: 'vifanidigital@gmail.com',
        priceRange: 'TZS 150,000 - TZS 2,500,000+',
        taxID: '722823',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Iringa',
          addressRegion: 'Iringa',
          addressCountry: 'TZ',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -7.7667,
          longitude: 35.6917,
        },
        areaServed: [
          { '@type': 'Country', name: 'Tanzania' },
          { '@type': 'City', name: 'Iringa' },
          { '@type': 'City', name: 'Dar es Salaam' },
          { '@type': 'City', name: 'Dodoma' },
          { '@type': 'City', name: 'Arusha' },
          { '@type': 'City', name: 'Mwanza' },
          { '@type': 'City', name: 'Mbeya' },
        ],
        sameAs: [
          'https://www.instagram.com/vifanidigital',
          'https://www.facebook.com/share/1DRFEddcbE/',
          'https://www.tiktok.com/@vifanidigital',
          'https://youtube.com/@vifanidigital',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Vifani Digital Services & Packages',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Starter Landing Page Website',
                description: 'Single-page responsive website with .co.tz/.com domain and business emails.',
              },
              price: '350000',
              priceCurrency: 'TZS',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Business Pro Corporate Website',
                description: 'Multi-page website for companies, schools, churches, and hotels with Local SEO.',
              },
              price: '750000',
              priceCurrency: 'TZS',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'E-Commerce & Online Store',
                description: 'Full online store with M-Pesa, Mixx by Yas, and AzamPay mobile money integration.',
              },
              price: '1200000',
              priceCurrency: 'TZS',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'AI Website Chatbot & WhatsApp Business Bot',
                description: '24/7 Swahili and English AI customer support assistant and automated WhatsApp menus.',
              },
              price: '450000',
              priceCurrency: 'TZS',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Custom Software, Vikoba System & FinTech API',
                description: 'Custom school, SACCOS, Vikoba management systems and USSD/STK mobile money APIs.',
              },
              price: '1500000',
              priceCurrency: 'TZS',
            },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://vifanidigital.com',
        url: 'https://vifanidigital.com',
        name: 'Vifani Digital',
        publisher: { '@id': 'https://vifanidigital.com' },
        inLanguage: ['sw-TZ', 'en-TZ'],
      },
    ],
  };

  return (
    <html lang="sw">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-slate-950 text-slate-100 flex flex-col min-h-screen antialiased"
      >
        <LanguageProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
