'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import { servicesData } from '@/lib/services';
import {
  Code2,
  CreditCard,
  MailCheck,
  Wifi,
  Bot,
  MessageCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Zap,
  Shield,
  TrendingUp,
  Globe,
  Smartphone,
  Server,
  ChevronRight,
  MapPin,
  Radio,
  Clock,
} from 'lucide-react';

export default function Home() {
  const [activeShowcase, setActiveShowcase] = useState(0);
  const { lang } = useLanguage();
  const currentLang = lang === 'en' ? 'en' : 'sw';
  const isEn = currentLang === 'en';

  const whatsappLink = getWhatsAppUrl(
    isEn
      ? 'Hello Vifani Digital! I visited your website and need advice about your services.'
      : 'Habari Vifani Digital! Nimetembelea tovuti yenu na nahitaji ushauri kuhusu huduma zenu.'
  );

  // Vifurushi 3 vikuu kutoka src/lib/services.js
  const featuredPackages = servicesData.packages.filter((pkg) =>
    ['starter-landing-page', 'business-pro-website', 'ecommerce-online-store'].includes(pkg.id)
  );
  const coreServices = [
    {
      title: isEn ? 'Websites & Online Stores' : 'Tovuti & Maduka Mtandaoni',
      tag: 'Web & E-Commerce',
      targetPackage: 'Business Pro Website',
      description: isEn
        ? 'We build fast, mobile-first websites and online stores engineered to rank on Google and turn visitors into paying customers.'
        : 'Tunatengeneza tovuti za kisasa zinazofunguka kwa kasi na maduka ya mtandaoni yaliyoundwa kupanda Google na kuleta wateja.',
      icon: <Code2 className="w-7 h-7 text-blue-400" />,
      color: 'from-blue-600/20 to-blue-900/5 border-blue-500/30 hover:border-blue-400',
      features: isEn
        ? ['Company, School, Church & Hotel Websites', 'E-Commerce with M-Pesa & AzamPay', '1-Year Domain (.co.tz / .com) Included']
        : ['Tovuti za Kampuni, Shule, Kanisa & Hoteli', 'Duka Mtandaoni lenye M-Pesa & AzamPay', 'Domain (.co.tz / .com) Mwaka 1 Bure'],
    },
    {
      title: isEn ? 'AI Chatbots & WhatsApp Bots' : 'AI Chatbots & WhatsApp Bots',
      tag: '24/7 Automation',
      targetPackage: 'AI Website Chatbot & Assistant',
      description: isEn
        ? 'Automate customer replies 24/7 in Swahili and English on your website and WhatsApp Business with instant price menus.'
        : 'Weka msaidizi wa AI anayejibu wateja wako saa 24 kwa Kiswahili na Kiingereza kwenye tovuti na WhatsApp Business.',
      icon: <Bot className="w-7 h-7 text-cyan-400" />,
      color: 'from-cyan-600/20 to-cyan-900/5 border-cyan-500/30 hover:border-cyan-400',
      features: isEn
        ? ['Custom AI Trained on Your Prices & Services', 'WhatsApp Instant Menu & Order Replies', 'Automatic Lead Capture to Your Phone']
        : ['AI Inayofunzwa Bei & Huduma Zako', 'Menyu ya WhatsApp Inayojibu Papo Hapo', 'Inakusanya Namba za Wateja Kiotomatiki'],
    },
    {
      title: isEn ? 'Payment Systems & FinTech' : 'Mifumo ya Malipo & FinTech',
      tag: 'FinTech & Custom Systems',
      targetPackage: 'Custom System & FinTech API',
      description: isEn
        ? 'Custom management systems for Vikoba, schools, and businesses integrated with M-Pesa, Mixx by Yas, AzamPay, and Bulk SMS.'
        : 'Mifumo maalum ya Vikoba, shule, na biashara iliyounganishwa na malipo ya M-Pesa, Mixx by Yas, AzamPay, na Bulk SMS.',
      icon: <CreditCard className="w-7 h-7 text-emerald-400" />,
      color: 'from-emerald-600/20 to-emerald-900/5 border-emerald-500/30 hover:border-emerald-400',
      features: isEn
        ? ['Mobile Money Push (USSD/STK) Integration', 'Vikoba, SACCOS & School Fee Systems', 'Bulk SMS Alerts (NextSMS / Africa’s Talking)']
        : ['Mobile Money Push (USSD/STK) Integration', 'Mifumo ya Vikoba, SACCOS & Ada za Shule', 'Taarifa za Bulk SMS Kiotomatiki'],
    },
    {
      title: isEn ? 'Business Email, Cloud & IT' : 'Business Email, Cloud & IT',
      tag: 'Identity & Infrastructure',
      targetPackage: 'Google Profile & Business Email',
      description: isEn
        ? 'Official corporate emails (@yourcompany.co.tz), Google Maps verification, Linux VPS servers, and Wi-Fi hotspot billing.'
        : 'Barua pepe rasmi za kiofisi (@kampuniyako.co.tz), usajili wa Google Maps, seva za Cloud VPS, na mifumo ya Wi-Fi.',
      icon: <MailCheck className="w-7 h-7 text-purple-400" />,
      color: 'from-purple-600/20 to-purple-900/5 border-purple-500/30 hover:border-purple-400',
      features: isEn
        ? ['Corporate Emails & Google Business Profile', 'Linux Cloud VPS & Daily Backups', 'MikroTik Hotspot Wi-Fi Voucher Billing']
        : ['Business Emails & Google Business Profile', 'Seva za Linux Cloud VPS & Auto Backups', 'Mfumo wa Kuuza Wi-Fi kwa Vocha (MikroTik)'],
    },
  ];

  const showcaseItems = [
    {
      title: 'Aura Radio Online (aura.or.tz)',
      badge: isEn ? 'Live Production Platform' : 'Mfumo Ulio Hewani (Live)',
      summary: isEn
        ? 'A 24/7 live digital radio streaming platform built and deployed by Vifani Digital—allowing listeners worldwide to tune in seamlessly on mobile and desktop.'
        : 'Jukwaa la redio ya mtandaoni linalorusha matangazo mubashara (Live Audio Stream) saa 24 na kuwafikia wasikilizaji popote duniani kupitia simu na kompyuta.',
      metrics: isEn
        ? ['Live at aura.or.tz', '24/7 Cloud Audio Stream', 'Fast Mobile Playback']
        : ['Iko Hewani: aura.or.tz', 'Matangazo Mubashara Saa 24', 'Inafunguka kwa Kasi Simuni'],
      liveUrl: 'https://aura.or.tz',
      internalLink: '/miradi',
    },
    {
      title: isEn ? 'Vifani Jamii — Vikoba & SACCOS Platform' : 'Vifani Jamii — Mfumo wa Vikoba & SACCOS',
      badge: 'FinTech SaaS & SMS Automation',
      summary: isEn
        ? 'A digital record-keeping platform for savings groups (Vikoba), shares, loans, and repayments—integrated with automated SMS reminders for debts and meetings.'
        : 'Mfumo wa kutunza kumbukumbu za hisa, michango, mikopo, na marejesho ya vikoba, ukiwa umeunganishwa na SMS API kutuma vikumbusho vya madeni na vikao kiotomatiki.',
      metrics: isEn
        ? ['Automated Debt SMS', 'Shares & Loan Tracking', 'Transparent Group Ledger']
        : ['SMS Reminder za Madeni', 'Hesabu za Hisa & Mikopo', 'Uwazi kwa Wanachama Wote'],
      liveUrl: null,
      internalLink: '/miradi',
    },
    {
      title: isEn ? 'Vifani Hotspot Wi-Fi Billing Solution' : 'Vifani Hotspot Wi-Fi Billing Solution',
      badge: 'Networking & Automation',
      summary: isEn
        ? 'A voucher-based Wi-Fi management and billing solution powered by MikroTik RouterOS to control user time, bandwidth, and access automatically.'
        : 'Mfumo wa kuuza intaneti ya Wi-Fi kwa vocha na kudhibiti muda na kasi ya watumiaji kiotomatiki kwa kutumia MikroTik RouterOS.',
      metrics: isEn
        ? ['MikroTik RouterOS', 'Time & Data Vouchers', 'Automated Access Control']
        : ['MikroTik RouterOS', 'Vocha za Muda & Data', 'Udhibiti wa Kiotomatiki'],
      liveUrl: null,
      internalLink: '/miradi',
    },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-14 pb-20 md:pt-20 md:pb-28 border-b border-slate-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-blue-600/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 text-xs sm:text-sm font-semibold text-blue-300 bg-blue-950/70 border border-blue-700/50 rounded-full shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>
              {isEn
                ? 'Modern Software & AI Solutions • Iringa & Across Tanzania'
                : 'Mifumo ya Kisasa & AI • Iringa & Tanzania Nzima'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            {isEn ? (
              <>
                We Build Systems That Grow{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400">
                  Your Business Digitally
                </span>
              </>
            ) : (
              <>
                Tunajenga Mifumo Inayokuza{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400">
                  Biashara Yako Kidijitali
                </span>
              </>
            )}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-400 mb-10 leading-relaxed">
            {isEn
              ? 'From Business Websites, AI Chatbots, and M-Pesa/AzamPay Systems to Corporate Emails and Cloud VPS. We turn your business into a 24/7 automated machine.'
              : 'Kuanzia Tovuti za Kibiashara, AI Chatbots, na Mifumo ya Malipo ya M-Pesa/AzamPay hadi Barua Pepe za Kiofisi na Cloud VPS. Tunafanya biashara yako ijiendeshe saa 24.'}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-14">
            <Link
              href="/huduma"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-blue-600/25 hover:-translate-y-1"
            >
              <span>{isEn ? 'Explore Packages & Pricing' : 'Angalia Vifurushi & Bei'}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 hover:border-emerald-500/60 font-semibold px-8 py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5 text-emerald-400" />
              <span>{isEn ? 'Chat With Us on WhatsApp' : 'Zungumza Nasi WhatsApp'}</span>
            </a>
          </div>

          {/* Live System UI Preview Strip */}
          <div className="max-w-5xl mx-auto mb-12 bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                <span className="ml-2 text-xs font-mono text-slate-400">vifanidigital.com — Live Automation Stack</span>
              </div>
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                ● System Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-4">
                <div className="text-xs font-bold text-emerald-400 mb-1">1. Mobile Money API</div>
                <div className="text-sm font-bold text-white">M-Pesa / AzamPay Push</div>
                <p className="text-xs text-slate-400 mt-1">
                  {isEn
                    ? 'Customer pays via USSD prompt → Instant digital receipt sent.'
                    : 'Mteja analipa kwa simu → Risiti ya SMS & Email inatumwa papo hapo.'}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-4">
                <div className="text-xs font-bold text-blue-400 mb-1">2. AI & WhatsApp Bot</div>
                <div className="text-sm font-bold text-white">24/7 Instant Replies</div>
                <p className="text-xs text-slate-400 mt-1">
                  {isEn
                    ? 'Answers pricing & service questions automatically in Swahili & English.'
                    : 'Inajibu maswali ya bei na huduma kiotomatiki hata ukiwa umelala.'}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-4">
                <div className="text-xs font-bold text-purple-400 mb-1">3. Live Deployment</div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>aura.or.tz</span>
                  <a
                    href="https://aura.or.tz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300"
                    title="Visit aura.or.tz"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {isEn
                    ? 'Real production platform running 24/7 on high-speed cloud servers.'
                    : 'Mfumo halisi ulio hewani saa 24 kwenye seva zenye kasi ya juu.'}
                </p>
              </div>
            </div>
          </div>

          {/* Trust Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6">
            <div className="p-2">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {isEn ? '2-7 Days' : 'Siku 2-7'}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">
                {isEn ? 'Website & Bot Delivery' : 'Tovuti & Bot Hewani'}
              </div>
            </div>
            <div className="p-2 border-l border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">99.9%</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">
                {isEn ? 'Cloud Server Uptime' : 'Kasi & Usalama wa Seva'}
              </div>
            </div>
            <div className="p-2 md:border-l border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">24/7</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">
                {isEn ? 'Direct Technical Support' : 'Usaidizi wa Kiufundi'}
              </div>
            </div>
            <div className="p-2 border-l border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-purple-400">100%</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">
                {isEn ? 'Full Client Ownership' : 'Umiliki Wako Halali'}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 2. TECH STACK STRIP */}
      <section className="bg-slate-900/40 border-b border-slate-900 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500 mb-6">
            {isEn
              ? 'Technologies & Systems We Integrate Into Your Business'
              : 'Teknolojia & Mifumo Tunayounganisha Kwenye Biashara Yako'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-slate-400 font-semibold text-sm sm:text-base">
            <span className="flex items-center gap-2 hover:text-white transition"><Globe className="w-4 h-4 text-blue-400" /> Next.js & React</span>
            <span className="flex items-center gap-2 hover:text-white transition"><Bot className="w-4 h-4 text-cyan-400" /> AI & WhatsApp Bots</span>
            <span className="flex items-center gap-2 hover:text-white transition"><Smartphone className="w-4 h-4 text-emerald-400" /> M-Pesa & AzamPay API</span>
            <span className="flex items-center gap-2 hover:text-white transition"><MailCheck className="w-4 h-4 text-purple-400" /> Google Business & Email</span>
            <span className="flex items-center gap-2 hover:text-white transition"><Server className="w-4 h-4 text-amber-400" /> Linux VPS & MikroTik</span>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span className="text-blue-400 font-bold text-sm uppercase tracking-wider">
              {isEn ? 'Our Core Services' : 'Huduma Zetu Kuu'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {isEn ? 'Everything You Need to Win the Market' : 'Kila Kitu Unachohitaji Kushinda Soko'}
            </h2>
          </div>
          <Link
            href="/huduma"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm"
          >
            <span>{isEn ? 'View All 9 Packages & Pricing' : 'Ona Vifurushi Vyote 9 na Bei'}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {coreServices.map((service, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${service.color} border p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1.5 group`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="bg-slate-950 w-14 h-14 rounded-2xl flex items-center justify-center border border-slate-800 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-950/80 text-slate-300 border border-slate-800">
                  {service.tag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 mb-6 leading-relaxed text-sm sm:text-base">
                {service.description}
              </p>

              <ul className="space-y-2.5 mb-8">
                {service.features.map((item, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-200 gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/mawasiliano?package=${encodeURIComponent(service.targetPackage)}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-blue-400 transition"
              >
                <span>{isEn ? 'Request This Service' : 'Omba Huduma Hii'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </section>
      {/* 4. INTERACTIVE SOLUTIONS SHOWCASE (INCLUDING LIVE AURA.OR.TZ) */}
      <section className="bg-slate-900/50 border-y border-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-emerald-400 font-bold text-sm uppercase tracking-wider">
              {isEn ? 'Live Projects & Solutions' : 'Miradi Iliyo Hewani & Suluhisho Zetu'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {isEn ? 'Real Systems Running in Production' : 'Mifumo Halisi Inayofanya Kazi Hewani'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {showcaseItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveShowcase(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    activeShowcase === idx
                      ? 'bg-blue-600/15 border-blue-500 shadow-lg'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-400 uppercase">{item.badge}</span>
                    {item.liveUrl && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                        <Radio className="w-3 h-3 animate-pulse" /> LIVE
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl">
              <span className="inline-block px-3 py-1 text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/60 rounded-full mb-4">
                {showcaseItems[activeShowcase].badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {showcaseItems[activeShowcase].title}
              </h3>
              <p className="text-slate-400 leading-relaxed mb-8 text-base">
                {showcaseItems[activeShowcase].summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                {showcaseItems[activeShowcase].metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center text-xs font-bold text-slate-200"
                  >
                    ✓ {metric}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                {showcaseItems[activeShowcase].liveUrl && (
                  <a
                    href={showcaseItems[activeShowcase].liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl transition inline-flex items-center gap-2 text-sm shadow-lg"
                  >
                    <span>{isEn ? 'Visit Live Site (aura.or.tz)' : 'Tembelea Tovuti Live (aura.or.tz)'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <Link
                  href={showcaseItems[activeShowcase].internalLink}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl transition inline-flex items-center gap-2 text-sm"
                >
                  <span>{isEn ? 'View Project Details' : 'Ona Maelezo ya Miradi'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED WEBSITE PACKAGES (CONNECTED TO SERVICES.JS) */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <span className="text-blue-400 font-bold text-sm uppercase tracking-wider">
            {isEn ? 'Transparent Pricing' : 'Bei Zetu Za Uwazi'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            {isEn ? 'Popular Website Packages' : 'Vifurushi Vikuu Vya Tovuti'}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            {isEn
              ? 'Every website package includes a free 1-year domain (.co.tz / .com), corporate emails, and Google Maps setup.'
              : 'Kila kifurushi cha tovuti kinajumuisha Domain (.co.tz / .com) mwaka 1 bure, email za kiofisi, na usajili wa Google Maps.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {featuredPackages.map((pkg) => {
            const content = pkg[currentLang];
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-8 border flex flex-col justify-between relative ${
                  pkg.highlight
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950/30 border-blue-500 shadow-2xl shadow-blue-950/50'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-xs font-extrabold px-4 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                    {isEn ? '★ Most Popular' : '★ Inayopendwa Zaidi'}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-slate-400 text-xs mb-5 leading-relaxed">{content.desc}</p>

                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 mb-6">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">{pkg.price}</div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mt-1">
                      <span>{content.period}</span>
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {content.delivery}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-8">
                    {content.features.slice(0, 4).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/mawasiliano?package=${encodeURIComponent(pkg.name)}`}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm text-center transition flex items-center justify-center gap-2 ${
                    pkg.highlight
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg'
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  <span>{isEn ? 'Select Package' : 'Chagua Kifurushi'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/huduma"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-bold text-blue-400 transition"
          >
            <span>
              {isEn
                ? 'See All 9 Services (AI Bots, FinTech, Cloud VPS & IT)'
                : 'Ona Huduma Zote 9 (AI Bots, FinTech, Cloud VPS & IT)'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      {/* 6. BEFORE VS AFTER (PROBLEM VS SOLUTION) */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              {isEn ? 'Why Upgrade Your Business System?' : 'Kwa Nini Uboreshe Mfumo wa Biashara Yako?'}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              {isEn
                ? 'See the difference between running manually and operating with Vifani Digital.'
                : 'Ona tofauti kati ya kuendesha biashara kizamani na kutumia mifumo ya Vifani Digital.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-950/90 border border-red-900/40 rounded-3xl p-8">
              <h3 className="text-lg font-bold text-red-400 mb-5">
                {isEn ? 'Without a Digital System' : 'Bila Mfumo wa Kidijitali'}
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-red-500/80 shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? 'Customers search on Google Maps and find your competitors instead.'
                      : 'Wateja wakitafuta huduma Google Maps wanawapata washindani wako.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-red-500/80 shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? 'Using free @gmail.com addresses looks informal when applying for tenders.'
                      : 'Kutumia email za bure (@gmail.com) kunapunguza uaminifu kwenye tenda kubwa.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-red-500/80 shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? 'Slow manual replies on WhatsApp cause impatient buyers to leave.'
                      : 'Kuchelewa kujibu meseji za WhatsApp kunafanya wateja waondoke.'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-950/90 border border-emerald-700/40 rounded-3xl p-8">
              <h3 className="text-lg font-bold text-emerald-400 mb-5">
                {isEn ? 'With Vifani Digital' : 'Ukiwa na Vifani Digital'}
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? 'Verified Google Business Profile & fast website that attracts local clients.'
                      : 'Google Business Profile iliyohakikiwa na tovuti inayovutia wateja wapya.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? 'Official corporate emails (@yourcompany.co.tz) that win client trust.'
                      : 'Barua pepe rasmi za kiofisi (@kampuniyako.co.tz) zinazoongeza heshima.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? '24/7 AI Chatbot & M-Pesa/AzamPay automation that closes sales automatically.'
                      : 'AI Chatbot na malipo ya M-Pesa/AzamPay yanayokamilisha mauzo saa 24.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
            <div className="w-12 h-12 bg-blue-950 border border-blue-800 rounded-2xl flex items-center justify-center text-blue-400 mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              {isEn ? 'High Speed & Top SEO' : 'Kasi ya Juu & SEO Bora'}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {isEn
                ? 'Built with modern Next.js technology so your website loads fast even on mobile networks and ranks higher on Google.'
                : 'Tunatumia teknolojia ya kisasa (Next.js) inayofanya tovuti yako ifunguke haraka hata kwenye mtandao wenye kasi ndogo na kupanda juu Google.'}
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
            <div className="w-12 h-12 bg-emerald-950 border border-emerald-800 rounded-2xl flex items-center justify-center text-emerald-400 mb-6">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              {isEn ? 'All Solutions Under One Roof' : 'Suluhisho Zote Sehemu Moja'}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {isEn
                ? 'Domains, Corporate Emails, Websites, AI Bots, Mobile Money APIs, and Cloud VPS—all managed by one dedicated team.'
                : 'Domain, Email za Kiofisi, Tovuti, AI Bots, Malipo ya Simu, na Cloud VPS—vyote vinakamilishwa sehemu moja.'}
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
            <div className="w-12 h-12 bg-purple-950 border border-purple-800 rounded-2xl flex items-center justify-center text-purple-400 mb-6">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              {isEn ? 'Built to Convert Visitors' : 'Imeundwa Kuleta Wateja'}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {isEn
                ? 'Every page includes direct WhatsApp actions, smart booking forms, and local SEO to turn visitors into real revenue.'
                : 'Kila ukurasa umewekewa vitufe vya WhatsApp, fomu za haraka, na Local SEO ili kumgeuza mtembeleaji kuwa mteja.'}
            </p>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-900/50 via-slate-900 to-emerald-900/30 border border-blue-700/40 rounded-3xl p-10 sm:p-16 text-center shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-700/50 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isEn ? 'Your First Consultation is Completely Free' : 'Ushauri wa Kwanza ni Bure Kabisa'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 max-w-3xl mx-auto leading-tight">
            {isEn
              ? 'Ready to Take Your Business to the Next Level?'
              : 'Uko Tayari Kuipeleka Biashara Yako Kwenye Kiwango Kingine?'}
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-10 text-base sm:text-lg">
            {isEn
              ? 'Do not lose customers to competitors due to lacking a strong online system. Contact us today to get started!'
              : 'Usiache wateja wako waende kwa washindani kwa kukosa mfumo bora mtandaoni. Wasiliana nasi leo tuanze!'}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/mawasiliano"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 shadow-lg"
            >
              <span>{isEn ? 'Request a Service Now' : 'Omba Huduma Sasa'}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat WhatsApp (+255 750 333 572)</span>
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-400">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span>
              {isEn
                ? 'Iringa, Tanzania • Serving Clients Nationwide'
                : 'Iringa, Tanzania • Tunahudumia Wateja Popote Nchini'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}