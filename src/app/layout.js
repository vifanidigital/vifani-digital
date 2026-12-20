import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
 
  title: {
    default: 'Vifani Digital | Software, Web Development & IT Solutions Tanzania',
    template: '%s | Vifani Digital',
  },
  description:
    'Vifani Digital ni kampuni ya teknolojia inayotoa huduma za Website Development, Mobile Apps, Mifumo ya Malipo ya Simu (M-Pesa, AzamPay), Business Email, Google Business Profile, na IT Support Iringa na Tanzania nzima.',
  keywords: [
    'Vifani',
    'Vifani Digital',
    'Vifani Iringa',
    'Software Development Tanzania',
    'Website Development Tanzania',
    'Web Design Iringa',
    'Mobile App Development Tanzania',
    'Business Email Registration Tanzania',
    'Google Business Profile Tanzania',
    'M-Pesa API Integration',
    'AzamPay Integration',
    'MikroTik Hotspot Wi-Fi Billing',
    'IT Support Iringa',
    'Developer Iringa',
    'Mhandisi wa Program Iringa',
    'Kampuni la utengenezaji wa website, na applications, games, n.k'
  ],
  publisher: 'Vifani Digital',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Vifani Digital | Software, Web Development & IT Solutions Tanzania',
    description:
      'Tunatengeneza Tovuti, Mobile Apps, Mifumo ya Malipo ya Simu, Business Emails, na huduma za IT Iringa na Tanzania nzima.',
    siteName: 'Vifani Digital',
    locale: 'sw_TZ',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 800,
        alt: 'Vifani Digital Logo',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: 'BANDIKA_MSIMBO_WAKO_WA_CONTENT_HAPA',
  },
};

export default function RootLayout({ children }) {
  // Structured Data (Schema.org) ya kibiashara pekee
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Vifani Digital',
    alternateName: ['Vifani', 'Vifani IT Solutions'],
    image: '/logo.png',
    telephone: '+255750333572',
    email: 'vifanidigital@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Iringa',
      addressRegion: 'Iringa',
      addressCountry: 'TZ',
    },
    areaServed: 'Tanzania',
    knowsAbout: [
      'Website Development',
      'Mobile Application Development',
      'Business Email Registration',
      'Google Business Profile',
      'Mobile Money API Integration',
      'IT Support and Networking',
      'Wi-Fi Hotspot Billing Systems',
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
      <body suppressHydrationWarning className="bg-slate-950 text-slate-100 flex flex-col min-h-screen antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
