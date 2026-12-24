'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import {
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Code2,
  CreditCard,
  MailCheck,
  Wifi,
  Bot,
  ArrowRight,
  PhoneCall,
  MapPin,
  Sparkles,
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { lang, changeLanguage } = useLanguage();

  const isEn = lang === 'en';

  const whatsappLink = getWhatsAppUrl(
    isEn
      ? 'Hello Vifani Digital! I visited your website and would like a consultation about your services.'
      : 'Habari Vifani Digital! Nimetembelea tovuti yenu na nahitaji ushauri kuhusu huduma zenu.'
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const serviceShortcuts = [
    {
      title: isEn ? 'Websites & E-Commerce' : 'Tovuti & E-Commerce',
      desc: isEn ? 'Modern websites for Companies, Schools & Stores' : 'Tovuti za kisasa, Shule & Maduka Mtandaoni',
      href: `/mawasiliano?package=${encodeURIComponent('Business Pro Website')}`,
      icon: <Code2 className="w-5 h-5 text-blue-400" />,
    },
    {
      title: isEn ? 'AI Chatbots & WhatsApp Bots' : 'AI Chatbots & WhatsApp Bots',
      desc: isEn ? '24/7 automated customer replies in SW & EN' : 'Majibu ya kiotomatiki saa 24 (SW & EN)',
      href: `/mawasiliano?package=${encodeURIComponent('AI Website Chatbot & Assistant')}`,
      icon: <Bot className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: isEn ? 'Systems & Mobile Money APIs' : 'Mifumo & Malipo ya Simu',
      desc: isEn ? 'M-Pesa, Mixx, AzamPay & Bulk SMS' : 'M-Pesa, Mixx, AzamPay & Bulk SMS',
      href: `/mawasiliano?package=${encodeURIComponent('Custom System & FinTech API')}`,
      icon: <CreditCard className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: isEn ? 'Business Email & Google Maps' : 'Business Email & Google Maps',
      desc: isEn ? 'Corporate emails & Google Business Profile' : 'Email za kiofisi & Google Business Profile',
      href: `/mawasiliano?package=${encodeURIComponent('Google Profile & Business Email')}`,
      icon: <MailCheck className="w-5 h-5 text-purple-400" />,
    },
    {
      title: isEn ? 'IT Support, Cloud VPS & Wi-Fi' : 'IT Support, Cloud VPS & Wi-Fi',
      desc: isEn ? 'Wi-Fi voucher billing, Linux VPS & CCTV' : 'Kuuza Wi-Fi kwa vocha, Linux VPS & CCTV',
      href: `/mawasiliano?package=${encodeURIComponent('IT Support & Wi-Fi Hotspot')}`,
      icon: <Wifi className="w-5 h-5 text-amber-400" />,
    },
  ];

  const navLinks = [
    { name: isEn ? 'Home' : 'Nyumbani', href: '/' },
    { name: isEn ? 'Services & Pricing' : 'Huduma & Bei', href: '/huduma', hasDropdown: true },
    { name: isEn ? 'Our Work' : 'Kazi Zetu', href: '/miradi' },
    { name: isEn ? 'About Us' : 'Kuhusu Sisi', href: '/kuhusu' },
    { name: isEn ? 'Contact' : 'Wasiliana Nasi', href: '/mawasiliano' },
  ];
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Announcement Bar */}
      <div className="hidden sm:block bg-gradient-to-r from-blue-950 via-slate-900 to-emerald-950 border-b border-slate-800/80 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {isEn ? 'Free Initial Consultation!' : 'Ushauri wa Kwanza ni Bure!'}
            </span>
            <span className="hidden md:flex items-center gap-1 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-blue-400" /> Iringa, Tanzania
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+255750333572"
              className="flex items-center gap-1.5 hover:text-white transition font-medium"
            >
              <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
              <span>+255 750 333 572</span>
            </a>
            <span className="text-slate-600">|</span>
            <a href="mailto:vifanidigital@gmail.com" className="hover:text-white transition">
              vifanidigital@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-slate-950/95 backdrop-blur-xl border-slate-800 shadow-2xl shadow-black/50 py-3'
            : 'bg-slate-950/85 backdrop-blur-md border-slate-800/70 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Vifani Digital Logo"
              className="w-10 h-10 rounded-xl object-cover shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-white tracking-tight leading-none">
                Vifani <span className="text-blue-400">Digital</span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-slate-400 mt-1">
                Software & IT Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180 text-blue-400' : ''
                        }`}
                      />
                    </Link>

                    {dropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[470px] z-50">
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl shadow-black/80 grid grid-cols-1 gap-1.5">
                          {serviceShortcuts.map((item, idx) => (
                            <Link
                              key={idx}
                              href={item.href}
                              className="flex items-start gap-3.5 p-2.5 rounded-xl hover:bg-slate-800/80 transition group"
                            >
                              <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl group-hover:border-blue-500/40 transition">
                                {item.icon}
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-bold text-white group-hover:text-blue-400 transition flex items-center justify-between">
                                  <span>{item.title}</span>
                                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                                </div>
                                <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                              </div>
                            </Link>
                          ))}

                          <div className="border-t border-slate-800 pt-2 mt-1">
                            <Link
                              href="/huduma"
                              className="w-full py-2.5 px-3 rounded-xl bg-blue-600/15 hover:bg-blue-600/25 text-blue-400 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                            >
                              <span>
                                {isEn ? 'View All 9 Packages & Pricing' : 'Angalia Vifurushi Vyote 9 na Bei Zake'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          {/* Right Action Buttons + Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => changeLanguage('sw')}
                className={`px-2 py-1.5 rounded-lg transition ${
                  lang === 'sw' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                SW
              </button>
              <button
                type="button"
                onClick={() => changeLanguage('en')}
                className={`px-2 py-1.5 rounded-lg transition ${
                  lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/mawasiliano"
              className="hidden sm:inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-xl transition shadow-lg shadow-blue-600/20"
            >
              <span>{isEn ? 'Get a Quote' : 'Omba Huduma'}</span>
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden md:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-slate-950 border-t border-slate-800 px-4 pt-3 pb-6 mt-3 space-y-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 px-4 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-4 mt-3 border-t border-slate-800 flex flex-col gap-3">
              <Link
                href="/mawasiliano"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-bold text-center"
              >
                {isEn ? 'Request a Service Now' : 'Omba Huduma Sasa'}
              </Link>
              <div className="flex items-center justify-between text-xs text-slate-400 px-1 pt-1">
                <span>+255 750 333 572</span>
                <span>Iringa, Tanzania</span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
