'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight, Building2 } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const whatsappLink = getWhatsAppUrl(
    isEn
      ? 'Hello Vifani Digital! I visited your website and need assistance.'
      : 'Habari Vifani Digital! Nimetembelea tovuti yenu na nahitaji msaada.'
  );

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/vifanidigital?utm_source=qr&bqrl=ZmgydzhkZDRiN2ps',
      style:
        'hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-pink-400/50 hover:shadow-lg hover:shadow-pink-500/25',
      svg: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/share/1DRFEddcbE/',
      style:
        'hover:bg-blue-600 hover:text-white hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/25',
      svg: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@vifanidigital?_r=1&_t=ZS-9CFLQsYcLdG',
      style:
        'hover:bg-slate-800 hover:text-cyan-300 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/25',
      svg: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com/@vifanidigital?si=n7zrxhUJM6Km-ExA',
      style:
        'hover:bg-red-600 hover:text-white hover:border-red-400/50 hover:shadow-lg hover:shadow-red-500/25',
      svg: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-2xl shadow-emerald-950/80 border border-emerald-400/30 transition-transform duration-300 hover:scale-110 flex items-center gap-2 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-sm font-bold">
          {isEn ? 'Chat on WhatsApp' : 'Chat WhatsApp'}
        </span>
      </a>
      {/* Main Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Vifani Digital Logo"
                className="w-9 h-9 rounded-xl object-cover shadow-md"
              />
              <span className="text-xl font-extrabold text-white tracking-tight">
                Vifani <span className="text-blue-400">Digital</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mb-4">
              {isEn
                ? 'We build modern websites, AI chatbots, mobile payment systems, corporate emails, and cloud infrastructure that grow businesses across Tanzania.'
                : 'Tunajenga tovuti za kisasa, AI chatbots, mifumo ya malipo ya simu, barua pepe za kiofisi, na suluhisho za IT zinazokuza biashara Tanzania.'}
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 px-3 py-1.5 rounded-lg">
              <Building2 className="w-3.5 h-3.5" />
              <span>{isEn ? 'BRELA Reg. No: 722823' : 'Usajili BRELA Na: 722823'}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              {isEn ? 'Quick Links' : 'Kurasa Muhimu'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  {isEn ? 'Home' : 'Nyumbani'}
                </Link>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  {isEn ? 'Services & Pricing' : 'Huduma & Vifurushi vya Bei'}
                </Link>
              </li>
              <li>
                <Link href="/miradi" className="hover:text-blue-400 transition">
                  {isEn ? 'Our Work & Platforms' : 'Kazi Zetu & Mifumo (Portfolio)'}
                </Link>
              </li>
              <li>
                <Link href="/kuhusu" className="hover:text-blue-400 transition">
                  {isEn ? 'About Us & FAQ' : 'Kuhusu Sisi & Maswali (FAQ)'}
                </Link>
              </li>
              <li>
                <Link href="/mawasiliano" className="hover:text-blue-400 transition">
                  {isEn ? 'Request a Quote' : 'Omba Huduma (Quotation)'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Platforms */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              {isEn ? 'Platforms & Solutions' : 'Mifumo & Suluhisho'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://aura.or.tz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition inline-flex items-center gap-1"
                >
                  <span>Aura Radio Online (Live)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <Link href="/miradi" className="hover:text-emerald-400 transition">
                  {isEn ? 'Vifani Jamii (Vikoba System)' : 'Vifani Jamii (Mfumo wa Vikoba)'}
                </Link>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  AI Chatbots & WhatsApp Bots
                </Link>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  M-Pesa & AzamPay API Integration
                </Link>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  Cloud VPS & Hotspot Wi-Fi Billing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              {isEn ? 'Contact Us' : 'Mawasiliano'}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Iringa, Tanzania</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+255750333572" className="hover:text-white transition">
                  +255 750 333 572
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a href="mailto:vifanidigital@gmail.com" className="hover:text-white transition">
                  vifanidigital@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Dedicated Centered Social Media Div */}
        <div className="max-w-7xl mx-auto px-4 mb-10">
          <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl py-6 px-4 flex flex-col items-center justify-center text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
              {isEn ? 'Connect With Us on Social Media' : 'Tufuatilie Kwenye Mitandao ya Kijamii'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              {socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  title={soc.name}
                  className={`px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2 text-xs font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-1 ${soc.style}`}
                >
                  {soc.svg}
                  <span>{soc.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="max-w-7xl mx-auto px-4 border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <p>
              {isEn
                ? '© 2026 Vifani Digital. All rights reserved.'
                : '© 2026 Vifani Digital. Haki zote zimehifadhiwa.'}
            </p>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {isEn ? 'All Systems Operational' : 'Mifumo Yote Iko Hewani'}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition">
              {isEn ? 'Privacy Policy' : 'Sera ya Faragha (Privacy Policy)'}
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition">
              {isEn ? 'Terms of Service' : 'Masharti ya Huduma (Terms)'}
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
