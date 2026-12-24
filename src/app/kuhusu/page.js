'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import {
  Target,
  Eye,
  ShieldCheck,
  Zap,
  Users,
  Award,
  ChevronDown,
  ArrowRight,
  MessageCircle,
  MapPin,
  Sparkles,
  CheckCircle2,
  Building2,
} from 'lucide-react';

export default function KuhusuPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const whatsappUrl = getWhatsAppUrl(
    isEn
      ? 'Hello Vifani Digital! I read about your company and would like a consultation.'
      : 'Habari Vifani Digital! Nimesoma kuhusu kampuni yenu na nahitaji ushauri.'
  );

  const values = [
    {
      title: isEn ? 'Quality & High Speed' : 'Ubora & Kasi ya Juu',
      desc: isEn
        ? 'We use modern technologies (Next.js, Cloud VPS) that ensure your websites and systems load fast and run reliably without downtime.'
        : 'Tunatumia teknolojia za kisasa (Next.js, Cloud VPS) zinazohakikisha tovuti na mifumo yako inafunguka haraka bila kukwama.',
      icon: <Zap className="w-6 h-6 text-blue-400" />,
    },
    {
      title: isEn ? 'Transparency & Trust' : 'Uwazi & Uaminifu',
      desc: isEn
        ? 'We are a BRELA-registered business providing clear upfront quotations with zero hidden charges and full client ownership.'
        : 'Tumesajiliwa kisheria (BRELA), tunatoa makadirio ya bei yaliyo wazi bila gharama zilizofichwa, na tunakabidhi umiliki kamili wa kazi yako.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    },
    {
      title: isEn ? 'AI & Smart Automation' : 'AI & Smart Automation',
      desc: isEn
        ? 'We go beyond static websites—integrating AI chatbots, WhatsApp bots, mobile money, and automated SMS alerts.'
        : 'Hatujengi tovuti za kawaida tu; tunaunganisha AI Chatbots, WhatsApp Bots, malipo ya simu, na SMS za kiotomatiki.',
      icon: <Award className="w-6 h-6 text-purple-400" />,
    },
    {
      title: isEn ? 'Dedicated Support' : 'Msaada wa Karibu',
      desc: isEn
        ? 'We stay close to our clients to provide hands-on training, technical support, and upgrades as your business grows.'
        : 'Tuko karibu na wateja wetu muda wote kutoa mafunzo, ushauri wa kiufundi, na maboresho kadiri biashara inavyokua.',
      icon: <Users className="w-6 h-6 text-amber-400" />,
    },
  ];

  const faqs = [
    {
      q: isEn
        ? 'What are your payment terms? Do I pay everything upfront?'
        : 'Utaratibu wenu wa malipo ukoje? Je, ninalipa pesa yote mwanzoni?',
      a: isEn
        ? 'No. We work on a transparent 50/50 milestone structure: 50% initial deposit to register your domain and begin development, and the remaining 50% after you preview and approve the completed work before final launch.'
        : 'Hapana. Tunatumia utaratibu wa uwazi wa 50/50: unalipa asilimia 50 ya awali ili kusajili domain na kuanza kazi, na asilimia 50 iliyobaki unailipa baada ya kukagua mfumo uliokamilika kabla ya kuuzindua rasmi.',
    },
    {
      q: isEn
        ? 'How long does it take to build a company website or AI chatbot?'
        : 'Inachukua muda gani kutengeneza tovuti ya kampuni au AI Chatbot?',
      a: isEn
        ? 'A single-page Landing Page or AI Chatbot takes 2 to 3 days, while a complete multi-page website for a company, school, or hotel takes 4 to 7 days depending on content readiness.'
        : 'Tovuti ya ukurasa mmoja (Landing Page) au AI Chatbot huchukua siku 2 hadi 3, wakati tovuti kamili ya kampuni, shule, au hoteli yenye kurasa nyingi huchukua siku 4 hadi 7 kulingana na upatikanaji wa taarifa kutoka kwako.',
    },
    {
      q: isEn
        ? 'Do you help register domain names (.co.tz) and corporate emails?'
        : 'Je, mnanisaidia kusajili jina la tovuti (.co.tz) na barua pepe za ofisi?',
      a: isEn
        ? 'Yes! We register your domain (.co.tz, .or.tz, or .com) under your name, set up corporate emails (e.g., info@yourcompany.co.tz), and verify your Google Business Profile on Maps.'
        : 'Ndiyo, tunakusajilia kikoa (.co.tz, .or.tz au .com) kwa umiliki wako, tunakutengenezea barua pepe za kiofisi (mfano: info@kampuniyako.co.tz), na kukuunganisha na Google Business Profile.',
    },
    {
      q: isEn
        ? 'Can you integrate mobile money payments into my system?'
        : 'Mnaweza kuunganisha malipo ya simu kwenye mfumo wangu?',
      a: isEn
        ? 'Absolutely. We integrate websites and custom systems with M-Pesa, Mixx by Yas, Airtel Money, and AzamPay so customers pay directly and receive instant SMS receipts.'
        : 'Kabisa. Tunaunganisha tovuti na mifumo maalum na M-Pesa, Mixx by Yas, Airtel Money, na AzamPay ili wateja walipe moja kwa moja na kupata risiti za SMS papo hapo.',
    },
    {
      q: isEn
        ? 'Can we use your existing platforms like Vifani Jamii without building from scratch?'
        : 'Je, tunaweza kutumia mifumo yenu iliyopo kama Vifani Jamii bila kutengeneza mpya?',
      a: isEn
        ? 'Yes. We offer ready-to-use platforms (such as Vifani Jamii for Vikoba and Vifani Wi-Fi Hotspot). You simply register and pay based on agreed terms and selected features.'
        : 'Ndiyo. Tuna mifumo iliyo tayari kutumika (kama Vifani Jamii kwa ajili ya Vikoba na Vifani Wi-Fi Hotspot). Unajisajili na kulipia kulingana na makubaliano na huduma unazotaka mfumo ukufanyie.',
    },
    {
      q: isEn
        ? 'Do I get technical support after my system is launched?'
        : 'Nikipata changamoto baada ya mfumo kukamilika napata msaada?',
      a: isEn
        ? 'Yes, we provide hands-on user training plus free technical support during the initial post-launch period, along with affordable monthly care plans.'
        : 'Ndiyo, tunatoa mafunzo ya jinsi ya kutumia mfumo wako pamoja na msaada wa kiufundi (Support) wa bure kwa kipindi cha mwanzo, na tuna mikataba nafuu ya matengenezo ya kila mwezi.',
    },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 1. Hero Section */}
      <section className="relative pt-16 pb-16 border-b border-slate-900 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[280px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-950/60 border border-blue-800/60 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isEn
                ? 'Your Technology Partner • Iringa, Tanzania'
                : 'Mshirika Wako wa Teknolojia • Iringa, Tanzania'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            {isEn ? (
              <>
                Empowering Your Business Growth Through{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                  Digital Innovation
                </span>
              </>
            ) : (
              <>
                Tunaiwezesha Biashara Yako Kukua Kwa{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                  Nguvu ya Kidijitali
                </span>
              </>
            )}
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            {isEn ? (
              <>
                <strong className="text-white">Vifani Digital</strong> is a registered technology business headquartered in Iringa, Tanzania. We specialize in building modern websites, AI chatbots, mobile payment systems, corporate emails, and cloud infrastructure for businesses, schools, and institutions.
              </>
            ) : (
              <>
                <strong className="text-white">Vifani Digital</strong> ni kampuni ya teknolojia iliyosajiliwa rasmi ikiwa na makao yake makuu mkoani Iringa, Tanzania. Tumejikita katika kujenga tovuti za kisasa, AI chatbots, mifumo ya malipo ya simu, barua pepe za kiofisi, na huduma za Cloud VPS kwa biashara, shule, na taasisi.
              </>
            )}
          </p>

          {/* Official Registration & Credentials Bar */}
          <div className="inline-flex flex-wrap justify-center items-center gap-4 sm:gap-8 bg-slate-900/80 border border-slate-800 px-6 py-3.5 rounded-2xl text-xs sm:text-sm">
            <span className="flex items-center gap-2 text-emerald-400 font-semibold">
              <Building2 className="w-4 h-4" />
              <span>{isEn ? 'BRELA Registered (No. 722823)' : 'Usajili wa BRELA (Na. 722823)'}</span>
            </span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="flex items-center gap-2 text-blue-400 font-semibold">
              <MapPin className="w-4 h-4" />
              <span>Iringa, Tanzania</span>
            </span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="flex items-center gap-2 text-slate-300 font-semibold">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>{isEn ? '100% Client Ownership' : 'Umiliki Kamili wa Mteja'}</span>
            </span>
          </div>
        </div>
      </section>
      {/* 2. Company Overview & Mission / Vision */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">
              {isEn ? 'What We Do' : 'Tunachokifanya'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              {isEn
                ? 'All Technology Solutions Under One Roof'
                : 'Suluhisho Zote za Teknolojia Chini ya Paa Moja'}
            </h2>
            <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
              {isEn
                ? 'We understand that many businesses lose customers and valuable time relying on manual processes or lacking a credible online presence. Vifani Digital bridges that gap by delivering clear, reliable, and results-driven digital solutions.'
                : 'Tunaelewa kuwa biashara nyingi zinapoteza wateja na muda mwingi kwa kutumia mifumo ya zamani au kutokuonekana kitaalamu mtandaoni. Vifani Digital ilianzishwa ili kuziba pengo hilo kwa kutoa suluhisho zinazoeleweka, imara, na zinazoleta matokeo ya haraka.'}
            </p>
            <div className="space-y-3 pt-2">
              {(isEn
                ? [
                    'Modern Websites, E-Commerce & Online Streaming Platforms',
                    'AI Website Chatbots & WhatsApp Business Automation Bots',
                    'Vikoba Systems (Vifani Jamii), School & Mobile Money APIs',
                    'Domain Registration (.co.tz), Business Emails & Google Maps',
                    'Linux Cloud VPS Management, CCTV & Wi-Fi Hotspot Billing',
                  ]
                : [
                    'Utengenezaji wa Tovuti, E-Commerce & Majukwaa ya Mtandaoni',
                    'AI Website Chatbots & WhatsApp Business Automation Bots',
                    'Mifumo ya Vikoba (Vifani Jamii), Shule & Malipo ya Simu',
                    'Usajili wa Vikoa (.co.tz), Business Emails & Google Maps',
                    'Usimamizi wa Seva (Cloud VPS), CCTV & Wi-Fi Hotspot Billing',
                  ]
              ).map((point, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gradient-to-b from-slate-900 to-blue-950/20 border border-blue-800/40 p-7 rounded-3xl">
              <div className="w-12 h-12 bg-blue-950 border border-blue-800/60 rounded-2xl flex items-center justify-center text-blue-400 mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {isEn ? 'Our Mission' : 'Dhamira Yetu (Mission)'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'To equip Tanzanian businesses and institutions with modern digital tools that streamline operations, build customer trust, and grow revenue.'
                  : 'Kuzipa biashara na taasisi za Tanzania nyenzo za kisasa za kidijitali zinazorahisisha utendaji kazi, kuongeza uaminifu kwa wateja, na kukuza mapato.'}
              </p>
            </div>

            <div className="bg-gradient-to-b from-slate-900 to-emerald-950/20 border border-emerald-800/40 p-7 rounded-3xl">
              <div className="w-12 h-12 bg-emerald-950 border border-emerald-800/60 rounded-2xl flex items-center justify-center text-emerald-400 mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {isEn ? 'Our Vision' : 'Dira Yetu (Vision)'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'To be the #1 trusted provider of software development, AI automation, web platforms, and IT infrastructure services across Tanzania.'
                  : 'Kuwa chaguo namba moja la huduma za uundaji wa mifumo, AI automation, tovuti, na usaidizi wa teknolojia (IT) nchini Tanzania.'}
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="pt-8 border-t border-slate-900">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              {isEn ? 'Our Core Values' : 'Misingi Inayotuongoza'}
            </h2>
            <p className="text-slate-400 text-sm">
              {isEn
                ? 'Every project we deliver is guided by these four pillars.'
                : 'Kila mradi tunaoufanya unazingatia nguzo hizi nne muhimu.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="bg-slate-900/50 border border-slate-800 hover:border-slate-700 p-6 rounded-2xl transition"
              >
                <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center mb-4">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{val.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 3. Interactive FAQ Section */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-wider">
              {isEn ? 'Quick Answers' : 'Pata Majibu Haraka'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
              {isEn ? 'Frequently Asked Questions (FAQ)' : 'Maswali Yanayoulizwa Mara kwa Mara (FAQ)'}
            </h2>
            <p className="text-slate-400 text-sm">
              {isEn
                ? 'Click any question below to view its full answer.'
                : 'Bonyeza swali lolote hapa chini kuona maelezo yake kwa kina.'}
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`border rounded-2xl transition-all duration-200 ${
                    isOpen
                      ? 'bg-slate-900 border-blue-500/50 shadow-lg'
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-bold text-white text-sm sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 mt-1 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA Section */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-r from-blue-900/40 via-slate-900 to-emerald-900/30 border border-blue-800/50 rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {isEn ? 'We Are Ready to Work With You' : 'Tuko Tayari Kufanya Kazi Nawe'}
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            {isEn
              ? 'Contact us today to discuss your project or how our platforms can simplify your operations.'
              : 'Wasiliana nasi leo tuzungumze kuhusu mradi wako au jinsi mifumo yetu inavyoweza kurahisisha kazi zako.'}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/mawasiliano"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
            >
              <span>{isEn ? 'Request a Service Now' : 'Omba Huduma Sasa'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat WhatsApp</span>
            </a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span>
              {isEn
                ? 'Iringa, Tanzania • Services Available Nationwide'
                : 'Iringa, Tanzania • Huduma Zinapatikana Nchi Nzima'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}