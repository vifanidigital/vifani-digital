'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import {
  Code2,
  CreditCard,
  MailCheck,
  Wifi,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  TrendingUp,
  Star,
  Globe,
  Smartphone,
  Server,
  ChevronRight,
  MapPin,
} from 'lucide-react';

export default function Home() {
  const [activeShowcase, setActiveShowcase] = useState(0);
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const whatsappLink = getWhatsAppUrl(
    isEn
      ? 'Hello Vifani Digital! I visited your website and need advice about your services.'
      : 'Habari Vifani Digital! Nimetembelea tovuti yenu na nahitaji ushauri kuhusu huduma zenu.'
  );

  const coreServices = [
    {
      title: isEn ? 'Websites & Mobile Apps' : 'Tovuti & Mobile Apps',
      tag: 'Web & Mobile',
      description: isEn
        ? 'We build fast, modern websites and Android/iOS apps designed to elevate your brand and attract clients.'
        : 'Tunatengeneza tovuti za kisasa zinazofunguka kwa kasi ya ajabu na Apps za Android/iOS zinazokuza chapa yako.',
      icon: <Code2 className="w-7 h-7 text-blue-400" />,
      color: 'from-blue-600/20 to-blue-900/5 border-blue-500/30 hover:border-blue-400',
      features: isEn
        ? ['Company, School & Hotel Websites', 'E-Commerce & Online Stores', 'Google Play Store Publishing']
        : ['Tovuti za Kampuni, Shule & Hoteli', 'E-Commerce & Maduka Mtandaoni', 'Google Play Store Publishing'],
    },
    {
      title: isEn ? 'Payment Systems & FinTech' : 'Mifumo ya Malipo & FinTech',
      tag: 'FinTech APIs',
      description: isEn
        ? 'Integrate your business with M-Pesa, Mixx by Yas, and AzamPay to collect payments and send instant SMS receipts.'
        : 'Unganisha biashara yako na M-Pesa, Mixx by Yas, na AzamPay ili kupokea malipo na kutuma risiti za SMS papo hapo.',
      icon: <CreditCard className="w-7 h-7 text-emerald-400" />,
      color: 'from-emerald-600/20 to-emerald-900/5 border-emerald-500/30 hover:border-emerald-400',
      features: isEn
        ? ['Mobile Money Push (USSD/STK)', 'Vikoba, SACCOS & School Fee Systems', 'Bulk SMS (NextSMS / Africa’s Talking)']
        : ['Mobile Money Push (USSD/STK)', 'Mifumo ya Vikoba, SACCOS & Ada', 'Bulk SMS (NextSMS / Africa’s Talking)'],
    },
    {
      title: isEn ? 'Business Email & Google SEO' : 'Business Email & Google SEO',
      tag: 'Digital Identity',
      description: isEn
        ? 'Build trust with official corporate emails (@yourcompany.co.tz) and rank #1 on Google Maps locally.'
        : 'Jenga uaminifu kwa kutumia barua pepe za kiofisi (@kampuniyako.co.tz) na kuonekana namba moja kwenye Google Maps.',
      icon: <MailCheck className="w-7 h-7 text-purple-400" />,
      color: 'from-purple-600/20 to-purple-900/5 border-purple-500/30 hover:border-purple-400',
      features: isEn
        ? ['Domain Registration (.co.tz / .com)', 'Spam-Free Corporate Emails', 'Google Business Profile Optimization']
        : ['Usajili wa Domain (.co.tz / .com)', 'Barua Pepe za Kiofisi Zisizoingia Spam', 'Google Business Profile Optimization'],
    },
    {
      title: isEn ? 'IT Support & Wi-Fi Hotspot' : 'IT Support & Wi-Fi Hotspot',
      tag: 'Infrastructure',
      description: isEn
        ? 'Office technical support, CCTV security cameras, and automated Wi-Fi voucher billing systems (MikroTik).'
        : 'Huduma za kiufundi za ofisi, kamera za ulinzi (CCTV), na mifumo ya kuuza Wi-Fi kwa vocha (MikroTik).',
      icon: <Wifi className="w-7 h-7 text-amber-400" />,
      color: 'from-amber-600/20 to-amber-900/5 border-amber-500/30 hover:border-amber-400',
      features: isEn
        ? ['Hotspot Wi-Fi Billing Systems', 'CCTV Cameras & Office Networking', 'Computer & Printer Maintenance']
        : ['Hotspot Wi-Fi Billing Systems', 'CCTV Cameras & Office Networking', 'Matengenezo ya Kompyuta & Printers'],
    },
  ];
  const showcaseItems = [
    {
      title: isEn ? 'Vifani Jamii — Vikoba & SACCOS Platform' : 'Vifani Jamii — Mfumo wa Vikoba & SACCOS',
      badge: 'FinTech SaaS & SMS Automation',
      summary: isEn
        ? 'A digital record-keeping platform for community savings groups (Vikoba), shares, loans, and repayments—integrated with automated SMS reminders for debts and meetings.'
        : 'Mfumo wa kutunza kumbukumbu za hisa, michango, mikopo, na marejesho ya vikoba, ukiwa umeunganishwa na SMS API kutuma vikumbusho vya madeni na vikao kiotomatiki.',
      metrics: isEn
        ? ['Vikoba Records', 'Auto Debt SMS Reminders', 'Meeting Alerts']
        : ['Kumbukumbu za Vikoba', 'SMS Reminder za Madeni', 'Taarifa za Vikao Auto'],
      link: '/miradi',
    },
    {
      title: 'Aura Radio Online (aura.or.tz)',
      badge: 'Online Radio & Media Streaming',
      summary: isEn
        ? 'A 24/7 live audio streaming web platform allowing listeners worldwide to tune into live broadcasts seamlessly on mobile and desktop.'
        : 'Jukwaa la redio ya mtandaoni linalorusha matangazo mubashara (Live Audio Stream) saa 24 na kuwafikia wasikilizaji popote duniani kupitia simu na kompyuta.',
      metrics: isEn
        ? ['24/7 Live Streaming', 'Official (.or.tz) Domain', 'Fast Mobile Playback']
        : ['24/7 Live Streaming', 'Kikoa Rasmi (.or.tz)', 'Kasi ya Juu Kwenye Simu'],
      link: '/miradi',
    },
    {
      title: isEn ? 'Vifani Hotspot Wi-Fi Billing Solution' : 'Vifani Hotspot Wi-Fi Billing Solution',
      badge: 'Networking & Automation',
      summary: isEn
        ? 'A voucher-based Wi-Fi management and billing solution powered by MikroTik RouterOS to control user time, bandwidth, and access automatically.'
        : 'Mfumo wa kuuza intaneti ya Wi-Fi kwa vocha na kudhibiti muda na kasi ya watumiaji kiotomatiki kwa kutumia MikroTik RouterOS.',
      metrics: isEn
        ? ['MikroTik Hotspot', 'Time & Data Vouchers', 'Easy Management']
        : ['MikroTik Hotspot', 'Vocha za Muda & Data', 'Uendeshaji Rahisi'],
      link: '/miradi',
    },
  ];

  const testimonials = [
    {
      name: 'Mwl. Joseph Mwakalinga',
      role: isEn ? 'School Director • Iringa' : 'Mkurugenzi wa Shule • Iringa',
      quote: isEn
        ? 'Since Vifani Digital built our website and connected us to Google Maps, new parents find us easily online and communication is much more modern.'
        : 'Tangu Vifani Digital watutengenezee tovuti na kutuunganisha na Google Maps, wazazi wapya wanatupata kirahisi mtandaoni na mawasiliano yamekuwa ya kisasa.',
    },
    {
      name: 'Neema Kihwelo',
      role: isEn ? 'Business Owner' : 'Mmiliki wa Duka & Biashara',
      quote: isEn
        ? 'Our official corporate emails (@ourcompany.co.tz) gave us huge credibility when bidding for tenders. Their service is fast and responsive.'
        : 'Barua pepe za kiofisi (@kampuniyetu.co.tz) zimetupa heshima kubwa tunapoomba tenda. Huduma yao ni ya haraka na wanajibu muda wote.',
    },
    {
      name: 'Baraka Mgaya',
      role: isEn ? 'Hostel & Wi-Fi Manager' : 'Msimamizi wa Hostel & Wi-Fi',
      quote: isEn
        ? 'The Wi-Fi voucher billing system they installed simplified everything. I no longer have to sit at the door selling internet—the system runs itself.'
        : 'Mfumo wa kuuza Wi-Fi kwa vocha walionifungia umerahisisha kila kitu. Sihitaji kukaa mlangoni kuuza intaneti tena, mfumo unafanya kazi wenyewe.',
    },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 border-b border-slate-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs sm:text-sm font-semibold text-blue-300 bg-blue-950/70 border border-blue-700/50 rounded-full shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>
              {isEn
                ? 'Modern Technology • Iringa & Across Tanzania'
                : 'Teknolojia ya Kisasa • Iringa & Tanzania Nzima'}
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
              ? 'From Business Websites, M-Pesa & AzamPay Payment Systems, and Corporate Emails to IT Support and Wi-Fi Billing. We turn your ideas into revenue-generating systems.'
              : 'Kuanzia Tovuti za Kibiashara, Mifumo ya Malipo ya M-Pesa & AzamPay, Barua Pepe za Kiofisi, hadi huduma za IT na Wi-Fi. Tunageuza mawazo yako kuwa mfumo unaoingiza kipato.'}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6">
            <div className="p-2">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {isEn ? '3-7 Days' : 'Siku 3-7'}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">
                {isEn ? 'Full Website Live' : 'Tovuti Kamili Hewani'}
              </div>
            </div>
            <div className="p-2 border-l border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">99.9%</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">
                {isEn ? 'Server Speed & Security' : 'Kasi & Usalama wa Seva'}
              </div>
            </div>
            <div className="p-2 md:border-l border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">24/7</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">
                {isEn ? 'Dedicated Support' : 'Usaidizi wa Karibu'}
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
            <span className="flex items-center gap-2 hover:text-white transition"><Smartphone className="w-4 h-4 text-emerald-400" /> M-Pesa & AzamPay API</span>
            <span className="flex items-center gap-2 hover:text-white transition"><MailCheck className="w-4 h-4 text-purple-400" /> Google Business & Email</span>
            <span className="flex items-center gap-2 hover:text-white transition"><Server className="w-4 h-4 text-cyan-400" /> Cloud VPS & Linux</span>
            <span className="flex items-center gap-2 hover:text-white transition"><Wifi className="w-4 h-4 text-amber-400" /> MikroTik Hotspot</span>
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
            <span>{isEn ? 'View All Packages & Pricing' : 'Ona Vifurushi Vyote na Bei'}</span>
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
                href="/huduma"
                className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-blue-400 transition"
              >
                <span>{isEn ? 'Select This Service' : 'Chagua Huduma Hii'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </section>
      {/* 4. INTERACTIVE SOLUTIONS SHOWCASE */}
      <section className="bg-slate-900/50 border-y border-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-emerald-400 font-bold text-sm uppercase tracking-wider">
              {isEn ? 'Our Solutions' : 'Suluhisho Zetu'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {isEn ? 'See How We Simplify Operations' : 'Tazama Jinsi Tunavyorahisisha Kazi'}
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
                  <span className="text-xs font-bold text-blue-400 uppercase">{item.badge}</span>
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
                <Link
                  href={showcaseItems[activeShowcase].link}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl transition inline-flex items-center gap-2 text-sm"
                >
                  <span>{isEn ? 'Explore This Solution' : 'Angalia Suluhisho Hili'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            {isEn ? 'Why Businesses Choose Us' : 'Kwa Nini Wafanyabiashara Wanatuchagua?'}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            {isEn
              ? 'We do not just build a website and leave; we become your technology partner to ensure you get real clients.'
              : 'Hatukutengenezei tovuti tu na kukuacha; tunakuwa mshirika wako wa teknolojia kuhakikisha unapata wateja.'}
          </p>
        </div>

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
                ? 'We use modern frameworks (Next.js) so your website loads fast even on slow connections and ranks higher on Google.'
                : 'Tunatumia teknolojia ya kisasa (Next.js) inayofanya tovuti yako ifunguke haraka hata kwenye mtandao wenye kasi ndogo na kupanda juu kwenye Google.'}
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
                ? 'No need to hire separate vendors for Domains, Emails, Websites, Mobile Money APIs, and IT Support. We handle everything.'
                : 'Huna haja ya kutafuta watu tofauti wa Domain, Email, Tovuti, Malipo ya Simu, na IT Support. Tunamaliza kila kitu chini ya paa moja.'}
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
                ? 'Every page includes direct WhatsApp buttons, smart quote forms, and Google Profile optimization to turn visitors into paying customers.'
                : 'Kila ukurasa tunaounda umewekewa vitufe vya WhatsApp, fomu za haraka, na Google Profile ili kumgeuza mtembeleaji kuwa mteja wako.'}
            </p>
          </div>
        </div>
      </section>
      {/* 6. CLIENT TESTIMONIALS */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-amber-400 font-bold text-sm uppercase tracking-wider">
              {isEn ? 'Client Testimonials' : 'Shuhuda za Wateja'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {isEn ? 'What Our Clients Say' : 'Wanaofanya Kazi Nasi Wanasema Nini?'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed italic mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-slate-900 pt-4">
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="max-w-6xl mx-auto px-4 py-20">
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
