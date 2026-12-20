'use client';

import { useState } from 'react';
import Link from 'next/link';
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
} from 'lucide-react';

export default function KuhusuPage() {
  const [openFaq, setOpenFaq] = useState(0);

  const values = [
    {
      title: "Ubora & Kasi ya Juu",
      desc: "Tunatumia teknolojia za kisasa zinazohakikisha tovuti na mifumo yako inafunguka haraka na kufanya kazi bila kukwama.",
      icon: <Zap className="w-6 h-6 text-blue-400" />,
    },
    {
      title: "Uwazi & Uaminifu",
      desc: "Tunatoa makadirio ya bei yaliyo wazi tangu mwanzo bila gharama zilizofichwa, na tunakabidhi umiliki kamili wa kazi yako.",
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    },
    {
      title: "Ubunifu & Automation",
      desc: "Hatujengi mifumo ya kawaida tu; tunaunganisha malipo ya simu na SMS za kiotomatiki ili kupunguza kazi za mikono.",
      icon: <Award className="w-6 h-6 text-purple-400" />,
    },
    {
      title: "Msaada wa Karibu",
      desc: "Tuko karibu na wateja wetu muda wote kutoa mafunzo, ushauri wa kiufundi, na maboresho kadiri biashara inavyokua.",
      icon: <Users className="w-6 h-6 text-amber-400" />,
    },
  ];

  const faqs = [
    {
      q: "Inachukua muda gani kutengeneza tovuti ya kampuni?",
      a: "Tovuti ya ukurasa mmoja (Landing Page) huchukua siku 2 hadi 3, wakati tovuti kamili ya kampuni, shule, au hoteli yenye kurasa nyingi huchukua siku 4 hadi 7 kulingana na upatikanaji wa taarifa kutoka kwako.",
    },
    {
      q: "Je, mnanisaidia kusajili jina la tovuti (.co.tz) na barua pepe za ofisi?",
      a: "Ndiyo, tunakusajilia kikoa (.co.tz, .or.tz au .com), tunakutengenezea barua pepe za kiofisi (mfano: info@kampuniyako.co.tz), na kukuunganisha na Google Business Profile ili uonekane kwenye ramani.",
    },
    {
      q: "Mnaweza kuunganisha malipo ya simu kwenye mfumo wangu?",
      a: "Kabisa. Tunaunganisha mifumo na M-Pesa, Mixx by Yas, Airtel Money, na AzamPay ili wateja wako walipe moja kwa moja na kupata risiti za SMS papo hapo.",
    },
    {
      q: "Je, tunaweza kutumia mifumo yenu iliyopo kama Vifani Jamii bila kutengeneza mpya?",
      a: "Ndiyo. Tuna mifumo iliyo tayari kutumika (kama Vifani Jamii kwa ajili ya Vikoba na Vifani Wi-Fi Hotspot). Unajisajili na kulipia kulingana na makubaliano na huduma unazotaka mfumo ukufanyie.",
    },
    {
      q: "Nikipata changamoto baada ya mfumo kukamilika napata msaada?",
      a: "Ndiyo, tunatoa mafunzo ya jinsi ya kutumia mfumo wako pamoja na msaada wa kiufundi (Support) wa bure kwa kipindi cha mwanzo, na tuna mikataba nafuu ya matengenezo ya kila mwezi.",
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
            <span>Mshirika Wako wa Teknolojia • Iringa, Tanzania</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Tunaiwezesha Biashara Yako Kukua Kwa{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Nguvu ya Kidijitali
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            <strong className="text-white">Vifani Digital</strong> ni kampuni ya teknolojia yenye makao yake makuu mkoani Iringa, Tanzania. Tumejikita katika kubuni na kujenga tovuti za kisasa, mifumo ya usimamizi na malipo ya simu, barua pepe za kiofisi, na huduma za miundombinu ya IT kwa biashara, shule, na taasisi mbalimbali.
          </p>
        </div>
      </section>

      {/* 2. Company Overview & Mission / Vision */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">
              Tunachokifanya
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Suluhisho Zote za Teknolojia Chini ya Paa Moja
            </h2>
            <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
              Tunaelewa kuwa biashara nyingi zinapoteza wateja na muda mwingi kwa kutumia mifumo ya zamani au kutokuonekana kitaalamu mtandaoni. Vifani Digital ilianzishwa ili kuziba pengo hilo kwa kutoa suluhisho zinazoeleweka, zenye gharama nafuu, na zinazoleta matokeo ya haraka.
            </p>
            <div className="space-y-3 pt-2">
              {[
                "Utengenezaji wa Tovuti, E-Commerce & Majukwaa ya Mtandaoni",
                "Mifumo ya Vikoba (Vifani Jamii), Shule & Malipo ya Simu",
                "Usajili wa Vikoa (.co.tz), Business Emails & Google Maps",
                "Huduma za IT Support, CCTV & Mifumo ya Wi-Fi Hotspot",
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mission & Vision Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gradient-to-b from-slate-900 to-blue-950/20 border border-blue-800/40 p-7 rounded-3xl">
              <div className="w-12 h-12 bg-blue-950 border border-blue-800/60 rounded-2xl flex items-center justify-center text-blue-400 mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Dhamira Yetu (Mission)</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Kuzipa biashara na taasisi za Tanzania nyenzo za kisasa za kidijitali zinazorahisisha utendaji kazi, kuongeza uaminifu kwa wateja, na kukuza mapato.
              </p>
            </div>

            <div className="bg-gradient-to-b from-slate-900 to-emerald-950/20 border border-emerald-800/40 p-7 rounded-3xl">
              <div className="w-12 h-12 bg-emerald-950 border border-emerald-800/60 rounded-2xl flex items-center justify-center text-emerald-400 mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Dira Yetu (Vision)</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Kuwa chaguo namba moja la huduma za uundaji wa mifumo, tovuti, na usaidizi wa teknolojia (IT) kwa wajasiriamali na taasisi nchini Tanzania.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="pt-8 border-t border-slate-900">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Misingi Inayotuongoza</h2>
            <p className="text-slate-400 text-sm">Kila mradi tunaoufanya unazingatia nguzo hizi nne muhimu.</p>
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
              Pata Majibu Haraka
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
              Maswali Yanayoulizwa Mara kwa Mara (FAQ)
            </h2>
            <p className="text-slate-400 text-sm">
              Bonyeza swali lolote hapa chini kuona maelezo yake kwa kina.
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
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 mt-1 pt-4">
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
            Tuko Tayari Kufanya Kazi Nawe
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Wasiliana nasi leo tuzungumze kuhusu mradi wako au jinsi mifumo yetu inavyoweza kurahisisha kazi zako.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/mawasiliano"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Omba Huduma Sasa</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me."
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
            <span>Iringa, Tanzania • Huduma Zinapatikana Nchi Nzima</span>
          </div>
        </div>
      </section>
    </div>
  );
}
