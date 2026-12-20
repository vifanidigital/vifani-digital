'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Headphones,
  Sparkles,
  Server,
  MessageSquare,
  Globe,
  Wrench,
  MessageCircle,
} from 'lucide-react';

export default function HudumaPage() {
  const [activeTab, setActiveTab] = useState('all');

  const packages = [
    {
      name: "Starter Landing Page",
      category: "web",
      price: "TZS 180,000",
      period: "Malipo ya mara moja",
      delivery: "Siku 2 - 3",
      desc: "Tovuti ya ukurasa mmoja wa kisasa kwa ajili ya kujitangaza na kupokea wateja WhatsApp.",
      features: [
        "Ukurasa mmoja wa kisasa (Mobile Responsive)",
        "Usajili wa Domain (.co.tz / .com) mwaka 1",
        "Business Emails 3 za kiofisi (@kampuni.co.tz)",
        "Kitufe cha WhatsApp Direct & Fomu ya Mawasiliano",
        "Usajili wa Google Business Profile (Maps) bure",
        "Cheti cha Usalama (SSL / HTTPS) bure",
      ],
      highlight: false,
    },
    {
      name: "Business Pro Website",
      category: "web",
      price: "TZS 450,000",
      period: "Kuanzia (Kifurushi Kamili)",
      delivery: "Siku 4 - 7",
      desc: "Tovuti kamili ya kampuni, shule, kanisa, au hoteli yenye kurasa nyingi na mfumo wa email.",
      features: [
        "Kurasa 5 hadi 8 za kisasa (Next.js / WordPress)",
        "Business Emails 10 za kiofisi (@kampuni.co.tz)",
        "Fomu ya mawasiliano yenye Auto-Reply Email",
        "Local SEO kupatikana kirahisi kwenye Google",
        "Kuunganishwa na Mitandao ya Kijamii & Google Maps",
        "Msaada wa kiufundi (Support) miezi 3 bure",
      ],
      highlight: true,
    },
    {
      name: "E-Commerce & Online Store",
      category: "web",
      price: "TZS 650,000",
      period: "Kuanzia",
      delivery: "Siku 7 - 12",
      desc: "Duka la mtandaoni lenye mfumo wa kuweka bidhaa, kusimamia oda, na kupokea malipo ya simu.",
      features: [
        "Mfumo wa kupakia bidhaa zisizo na kikomo",
        "Malipo ya M-Pesa, Mixx by Yas & AzamPay",
        "Risiti za kiotomatiki kwa Email & SMS",
        "Dashboard ya kusimamia mauzo na wateja",
        "Mafunzo ya jinsi ya kuendesha duka lako",
        "Msaada wa kiufundi (Support) miezi 3 bure",
      ],
      highlight: false,
    },
    {
      name: "Google Profile & Business Email",
      category: "systems",
      price: "TZS 80,000",
      period: "Malipo ya mara moja",
      delivery: "Masaa 24",
      desc: "Kwa maduka, kliniki, na ofisi zinazotaka kuonekana Google Maps na kutumia email za kiofisi.",
      features: [
        "Usajili & Uhakiki wa Google Business Profile",
        "Barua pepe 3 za kiofisi (@kampuni.co.tz)",
        "Usajili wa Domain (.co.tz au .com) mwaka 1",
        "Ushauri wa kupata Reviews za wateja",
      ],
      highlight: false,
    },
    {
      name: "Custom System & FinTech API",
      category: "systems",
      price: "TZS 900,000+",
      period: "Kulingana na ukubwa wa mfumo",
      delivery: "Wiki 2 - 4",
      desc: "Mifumo maalum ya usimamizi wa shule, vikoba, au kuunganisha malipo ya simu kwenye mfumo wako.",
      features: [
        "Mifumo ya Shule, Vikoba, SACCOS au Duka (POS)",
        "Mobile Money Push (USSD/STK) Integration",
        "Bulk SMS Integration (NextSMS / Africa's Talking)",
        "Dashboard ya Admin na Ripoti za Fedha",
        "Seva imara (Ubuntu VPS) na Backups za kila siku",
      ],
      highlight: false,
    },
    {
      name: "IT Support & Wi-Fi Hotspot",
      category: "systems",
      price: "TZS 100,000+",
      period: "Kwa mradi / Mkataba wa mwezi",
      delivery: "Huduma ya Haraka",
      desc: "Huduma za kiufundi za ofisi, mitandao, kamera za ulinzi, na mifumo ya kuuza Wi-Fi kwa vocha.",
      features: [
        "MikroTik Hotspot Billing (Kuuza Wi-Fi kwa vocha)",
        "Ufungaji wa CCTV IP Cameras & Networking",
        "Matengenezo ya Kompyuta, Windows & Printers",
        "Mkataba wa usaidizi wa IT kila mwezi (Retainer)",
      ],
      highlight: false,
    },
  ];

  const filteredPackages =
    activeTab === 'all'
      ? packages
      : packages.filter((pkg) => pkg.category === activeTab);

  const comparisonRows = [
    { feature: "Idadi ya Kurasa", starter: "Ukurasa 1", pro: "Kurasa 5 - 8", ecom: "Kurasa 10+ & Duka" },
    { feature: "Domain (.co.tz / .com) Bure Mwaka 1", starter: true, pro: true, ecom: true },
    { feature: "Business Emails (@kampuniyako)", starter: "3 Emails", pro: "10 Emails", ecom: "15 Emails" },
    { feature: "Google Business Profile Setup", starter: true, pro: true, ecom: true },
    { feature: "WhatsApp Direct & Contact Form", starter: true, pro: true, ecom: true },
    { feature: "Auto-Reply Email kwa Wateja", starter: false, pro: true, ecom: true },
    { feature: "Malipo ya M-Pesa / Mixx / AzamPay", starter: false, pro: "Hiari (Add-on)", ecom: true },
    { feature: "Mfumo wa Kusimamia Bidhaa (Admin)", starter: false, pro: false, ecom: true },
    { feature: "Msaada wa Kiufundi (Free Support)", starter: "Mwezi 1", pro: "Miezi 3", ecom: "Miezi 3" },
  ];

  const addons = [
    {
      title: "Usajili wa Domain (.co.tz / .com)",
      price: "TZS 35,000 / mwaka",
      desc: "Jina rasmi la biashara yako mtandaoni linalosajiliwa kwa umiliki wako.",
      icon: <Globe className="w-6 h-6 text-blue-400" />,
    },
    {
      title: "Bulk SMS Integration",
      price: "TZS 120,000 (Setup)",
      desc: "Tuma SMS zenye jina la kampuni yako (Sender ID) kwa wateja wako kiotomatiki.",
      icon: <MessageSquare className="w-6 h-6 text-emerald-400" />,
    },
    {
      title: "Cloud VPS Hosting & SSL",
      price: "TZS 150,000 / mwaka",
      desc: "Uhifadhi wa tovuti na mifumo yako kwenye seva zenye kasi na usalama wa hali ya juu.",
      icon: <Server className="w-6 h-6 text-purple-400" />,
    },
    {
      title: "Matengenezo ya Kila Mwezi (Care Plan)",
      price: "TZS 50,000 / mwezi",
      desc: "Maboresho ya maudhui, ulinzi wa tovuti, backups, na usaidizi wa kiufundi muda wote.",
      icon: <Wrench className="w-6 h-6 text-amber-400" />,
    },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 1. Header Section */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-950/60 border border-blue-800/60 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Vifurushi Vya Uwazi • Hakuna Gharama Zilizofichwa</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">
          Huduma & Vifurushi Vya <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Vifani Digital</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg mb-10">
          Chagua kifurushi kinachoendana na hatua ya biashara yako. Ukibonyeza kifurushi chochote, mfumo utajaza taarifa zake moja kwa moja kwenye fomu ya maombi.
        </p>

        {/* Category Filter Tabs */}
        <div className="inline-flex flex-wrap justify-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              activeTab === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Huduma Zote (6)
          </button>
          <button
            onClick={() => setActiveTab('web')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              activeTab === 'web'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Tovuti & E-Commerce
          </button>
          <button
            onClick={() => setActiveTab('systems')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              activeTab === 'systems'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Mifumo, FinTech & IT
          </button>
        </div>
      </section>

      {/* 2. Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredPackages.map((pkg, idx) => {
            const bookingUrl = `/mawasiliano?package=${encodeURIComponent(pkg.name)}&price=${encodeURIComponent(pkg.price)}`;

            return (
              <div
                key={idx}
                className={`rounded-3xl p-8 border flex flex-col justify-between transition duration-300 relative ${
                  pkg.highlight
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950/30 border-blue-500 shadow-2xl shadow-blue-950/50 lg:-translate-y-3 hover:lg:-translate-y-4'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:-translate-y-1'
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg whitespace-nowrap">
                    ★ Inayopendwa Zaidi (Popular)
                  </div>
                )}

                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{pkg.name}</h2>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">{pkg.desc}</p>

                  <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 mb-6">
                    <div className="text-3xl font-extrabold text-white">{pkg.price}</div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mt-1.5">
                      <span>{pkg.period}</span>
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {pkg.delivery}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={bookingUrl}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-center transition flex items-center justify-center gap-2 ${
                    pkg.highlight
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/40'
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  <span>Chagua Kifurushi Hiki</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-950/70 border border-blue-800/50 rounded-xl text-blue-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">Umiliki Kamili wa Kazi</h3>
              <p className="text-sm text-slate-400">Domain, email, na mfumo wako vinasajiliwa kwa jina lako.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-emerald-950/70 border border-emerald-800/50 rounded-xl text-emerald-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">Tunakabidhi Kwa Wakati</h3>
              <p className="text-sm text-slate-400">Tunazingatia muda tulioahidi na kukupa mrejesho kila hatua.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-950/70 border border-purple-800/50 rounded-xl text-purple-400 shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">Mafunzo & Support Bure</h3>
              <p className="text-sm text-slate-400">Tunakufundisha jinsi ya kutumia mfumo wako hatua kwa hatua.</p>
            </div>
          </div>
        </div>
      </section>
      {/* 4. Feature Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Linganisha Vifurushi Vya Tovuti</h2>
          <p className="text-slate-400 text-sm sm:text-base">Angalia kwa undani kile unachopata kwenye kila kifurushi cha tovuti.</p>
        </div>

        <div className="overflow-x-auto bg-slate-900/50 border border-slate-800 rounded-2xl">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900">
                <th className="p-4 text-sm font-bold text-slate-300">Kipengele (Feature)</th>
                <th className="p-4 text-sm font-bold text-white text-center">Starter Page</th>
                <th className="p-4 text-sm font-bold text-blue-400 text-center">Business Pro ★</th>
                <th className="p-4 text-sm font-bold text-white text-center">E-Commerce</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-sm">
              {comparisonRows.map((row, i) => (
                <tr key={i} className="hover:bg-slate-900/40">
                  <td className="p-4 text-slate-300 font-medium">{row.feature}</td>
                  <td className="p-4 text-center text-slate-400">
                    {typeof row.starter === 'boolean' ? (
                      row.starter ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                    ) : row.starter}
                  </td>
                  <td className="p-4 text-center text-white font-semibold bg-blue-950/10">
                    {typeof row.pro === 'boolean' ? (
                      row.pro ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                    ) : row.pro}
                  </td>
                  <td className="p-4 text-center text-slate-300">
                    {typeof row.ecom === 'boolean' ? (
                      row.ecom ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                    ) : row.ecom}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Add-Ons Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Huduma za Ziada (Add-Ons)</h2>
          <p className="text-slate-400 text-sm sm:text-base">Unaweza kuongeza huduma hizi kwenye kifurushi chako wakati wowote.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {addons.map((item, idx) => (
            <div key={idx} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold text-white mb-1">{item.title}</h3>
              <p className="text-blue-400 text-sm font-bold mb-3">{item.price}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. How We Work (4-Step Process) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Jinsi Tunavyofanya Kazi</h2>
          <p className="text-slate-400 text-sm sm:text-base">Hatua 4 rahisi kuanzia wazo lako hadi mfumo kuanza kufanya kazi.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Ushauri & Mahitaji", desc: "Unatueleza lengo la biashara yako na tunakushauri suluhisho bora." },
            { step: "02", title: "Malipo ya Awali (50%)", desc: "Unalipa asilimia 50 ya gharama ili tuanze usajili na uundaji mara moja." },
            { step: "03", title: "Uundaji & Majaribio", desc: "Tunatengeneza mfumo na kukupa link ya kuukagua na kutoa maoni yako." },
            { step: "04", title: "Uzinduzi & Mafunzo", desc: "Unakamilisha malipo yaliyobaki, tunauweka hewani, na tunakufundisha kuutumia." },
          ].map((s, i) => (
            <div key={i} className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl">
              <span className="text-3xl font-extrabold text-blue-500/40 block mb-3">{s.step}</span>
              <h3 className="font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Bottom Custom Quote CTA */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-r from-blue-900/40 to-emerald-900/30 border border-blue-800/50 rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Unahitaji Mfumo Maalum Usiokuwepo Hapa?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Wasiliana nasi tukuandalie makadirio ya bei (Quotation) kulingana na mahitaji halisi ya taasisi au kampuni yako.
          </p>
          <a
            href="https://wa.me."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Zungumza Nasi WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}