'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Radio,
  Users,
  Wifi,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BellRing,
  Globe,
  KeyRound,
  Layers,
} from 'lucide-react';

export default function MiradiPage() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: "Vifani Jamii — Mfumo wa Vikoba & SACCOS",
      category: "fintech",
      badge: "FinTech SaaS & SMS Automation",
      status: "Inapatikana Kutumika (Ready to Use)",
      liveUrl: null,
      canSubscribe: true,
      subscribeLink: "/mawasiliano?package=Matumizi%20ya%20Vifani%20Jamii%20(Makubaliano)&price=Kulingana%20na%20Huduma",
      subscribeLabel: "Jisajili Kutumia Vifani Jamii",
      desc: "Mfumo kamili wa kidijitali wa kutunza kumbukumbu za vikundi vya kijamii (Vikoba), hisa, michango, mikopo, na marejesho, ukiwa umeunganishwa na mfumo wa SMS za kiotomatiki.",
      highlights: [
        "Utunzaji wa kumbukumbu za wanachama, hisa, mikopo, na riba",
        "Imeunganishwa na Bulk SMS API kwa ajili ya risiti za miamala",
        "Automation ya kutuma vikumbusho (Reminders) vya madeni kabla ya tarehe",
        "Taarifa za kiotomatiki za vikao vya kikundi kwa wanachama wote",
      ],
      tech: ["Node.js", "Express", "MySQL", "Bulk SMS API", "Automated Cron Jobs"],
      quoteLink: "/mawasiliano?package=Mfumo%20Maalum%20wa%20Vikoba%20(Custom)&price=TZS%20900%2C000%2B",
    },
    {
      title: "Aura Radio Online (aura.or.tz)",
      category: "web",
      badge: "Online Radio & Web Platform",
      status: "Live Hewani",
      liveUrl: "https://aura.or.tz",
      canSubscribe: false,
      desc: "Jukwaa la kisasa la redio ya mtandaoni (Online Radio Streaming) linalowezesha wasikilizaji kusikiliza matangazo mubashara (Live Stream) saa 24 kupitia simu na kompyuta popote duniani.",
      highlights: [
        "Mfumo imara wa kurusha matangazo mubashara (24/7 Audio Streaming)",
        "Tovuti ya kisasa inayofunguka kwa kasi kwenye simu na kompyuta",
        "Usajili wa kikoa rasmi (.or.tz) na mipangilio ya seva ya matangazo",
        "Muonekano rahisi unaowezesha wasikilizaji kufuatilia vipindi",
      ],
      tech: ["Web Streaming", "Linux VPS", "AzuraCast", "Domain & DNS (.or.tz)"],
      quoteLink: "/mawasiliano?package=Tovuti%20%26%20Online%20Radio%20Platform&price=TZS%20450%2C000%2B",
    },
    {
      title: "Vifani Hotspot Wi-Fi Billing System",
      category: "network",
      badge: "Networking & Captive Portal",
      status: "Inapatikana Kutumika (Ready to Use)",
      liveUrl: null,
      canSubscribe: true,
      subscribeLink: "/mawasiliano?package=Matumizi%20ya%20Mfumo%20wa%20Wi-Fi%20(Makubaliano)&price=Kulingana%20na%20Huduma",
      subscribeLabel: "Unganisha Biashara Yako ya Wi-Fi",
      desc: "Mfumo wa usimamizi na uuzaji wa huduma za intaneti ya Wi-Fi kwa watumiaji wa mtaani, hostels, na makazi, ukiwa na ukurasa wa kuingia (Captive Portal) na udhibiti wa muda na kasi.",
      highlights: [
        "Mfumo wa kuuza vifurushi vya intaneti kwa vocha (Time & Data Limits)",
        "Ukurasa maalum wa kuunganisha wateja (Custom Captive Portal)",
        "Udhibiti wa kasi ya intaneti (Bandwidth Management) kwa kila mtumiaji",
        "Unalipia kulingana na ukubwa wa mtandao na huduma unazohitaji",
      ],
      tech: ["MikroTik RouterOS", "Hotspot Captive Portal", "Network Security"],
      quoteLink: "/mawasiliano?package=Ufungaji%20wa%20Mfumo%20Mpya%20wa%20Wi-Fi&price=TZS%20150%2C000%2B",
    },
  ];

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 1. Header Section */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-950/60 border border-emerald-800/60 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Miradi Halisi & Mifumo Iliyo Tayari Kutumika</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">
          Kazi Zetu &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Mifumo Inayofanya Kazi
          </span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg mb-10">
          Unaweza kuomba kutengenezewa mfumo wako mpya, au kuomba kutumia mifumo yetu iliyopo tayari (<strong className="text-slate-200">Vifani Jamii</strong> na <strong className="text-slate-200">Vifani Wi-Fi</strong>) kwa makubaliano kulingana na huduma unazohitaji.
        </p>

        {/* Filter Buttons */}
        <div className="inline-flex flex-wrap justify-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Miradi Yote ({projects.length})
          </button>
          <button
            onClick={() => setFilter('fintech')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'fintech'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Vifani Jamii & SMS
          </button>
          <button
            onClick={() => setFilter('web')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'web'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Tovuti & Online Media
          </button>
          <button
            onClick={() => setFilter('network')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'network'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Mitandao & Wi-Fi
          </button>
        </div>
      </section>

      {/* 2. Featured Projects List */}
      <section className="max-w-6xl mx-auto px-4 py-8 space-y-10">
        {filteredProjects.map((proj, index) => (
          <div
            key={index}
            className="bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 rounded-3xl p-8 sm:p-10 transition duration-300 shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              {/* Left Column: Details */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-xs font-bold text-blue-400 bg-blue-950/70 border border-blue-800/50 px-3.5 py-1 rounded-full">
                    {proj.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-3 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    {proj.status}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                  {proj.title}
                </h2>

                <p className="text-slate-300 text-base leading-relaxed mb-6">
                  {proj.desc}
                </p>

                <div className="space-y-2.5 mb-8">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Vipengele Vikuu Vilivyojengwa:
                  </h3>
                  {proj.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-semibold bg-slate-950 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Action Card */}
              <div className="lg:w-80 bg-slate-950/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shrink-0 space-y-5">
                <div>
                  <div className="w-12 h-12 bg-blue-950/70 border border-blue-800/50 rounded-xl flex items-center justify-center text-blue-400 mb-4">
                    {proj.category === 'web' && <Radio className="w-6 h-6" />}
                    {proj.category === 'fintech' && <Users className="w-6 h-6 text-emerald-400" />}
                    {proj.category === 'network' && <Wifi className="w-6 h-6 text-amber-400" />}
                  </div>
                  <h4 className="font-bold text-white text-base mb-1.5">
                    {proj.canSubscribe ? "Anza Kutumia Leo Bila Kusubiri" : "Unahitaji Mfumo Kama Huu?"}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {proj.canSubscribe
                      ? "Unaweza kusajili kikundi au biashara yako kwenye mfumo huu uliopo tayari na kulipia kulingana na huduma unazotumia, au ukaomba kutengenezewa wako maalum."
                      : "Tunaweza kukutengenezea mfumo huu ukiwa na nembo, jina, na mahitaji maalum ya taasisi yako."}
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  {proj.canSubscribe && (
                    <Link
                      href={proj.subscribeLink}
                      className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                    >
                      <KeyRound className="w-4 h-4 shrink-0" />
                      <span>{proj.subscribeLabel}</span>
                    </Link>
                  )}

                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold transition flex items-center justify-center gap-2 border border-slate-700"
                    >
                      <Globe className="w-4 h-4 text-blue-400" />
                      <span>Tembelea Tovuti (Live)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <Link
                    href={proj.quoteLink}
                    className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 ${
                      proj.canSubscribe
                        ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                    }`}
                  >
                    <span>Omba Kutengenezewa Wako</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
      {/* 3. SaaS / Ready-to-Use Systems Explanation Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">
                Chaguo Rahisi la Gharama (SaaS Model)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Tumia Mifumo Yetu Iliyopo Tayari Kwa Makubaliano
              </h2>
            </div>
            <Layers className="w-10 h-10 text-blue-500 hidden md:block shrink-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950/80 border border-slate-800/80 p-6 rounded-2xl">
              <h3 className="font-bold text-white text-lg mb-2 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-400" />
                <span>1. Mfumo wa Vifani Jamii (Vikoba & Vikundi)</span>
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Badala ya kulipa gharama kubwa kutengeneza mfumo mpya, sajili kikundi chako kwenye <strong className="text-slate-200">Vifani Jamii</strong>. Unachagua huduma unazotaka (kama utunzaji wa hisa, mikopo, au SMS za vikumbusho vya madeni na vikao) na unalipia kulingana na makubaliano ya matumizi.
              </p>
              <Link
                href="/mawasiliano?package=Matumizi%20ya%20Vifani%20Jamii%20(Makubaliano)&price=Kulingana%20na%20Huduma"
                className="text-emerald-400 hover:text-emerald-300 text-sm font-bold inline-flex items-center gap-1.5"
              >
                <span>Omba Kutumia Vifani Jamii</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-slate-950/80 border border-slate-800/80 p-6 rounded-2xl">
              <h3 className="font-bold text-white text-lg mb-2 flex items-center gap-2">
                <Wifi className="w-5 h-5 text-amber-400" />
                <span>2. Mfumo wa Vifani Wi-Fi (Hotspot Billing)</span>
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Una mtandao wa intaneti na unataka kuuza Wi-Fi kwa vocha kwa majirani, wapangaji, au wateja wako? Tumia mfumo wetu uliopo tayari kwa makubaliano yanayolingana na idadi ya watumiaji na huduma unazohitaji.
              </p>
              <Link
                href="/mawasiliano?package=Matumizi%20ya%20Mfumo%20wa%20Wi-Fi%20(Makubaliano)&price=Kulingana%20na%20Huduma"
                className="text-amber-400 hover:text-amber-300 text-sm font-bold inline-flex items-center gap-1.5"
              >
                <span>Omba Kutumia Mfumo wa Wi-Fi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Automation Highlight Banner */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-r from-blue-900/40 via-slate-900 to-emerald-900/30 border border-blue-800/50 rounded-3xl p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/50 rounded-full">
            <BellRing className="w-3.5 h-3.5" />
            <span>Nguvu ya SMS & Automation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Geuza Kazi za Kila Siku Kuwa Mfumo Unaojiendesha
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-sm sm:text-base leading-relaxed">
            Kama tulivyofanya kwenye <strong className="text-white">Vifani Jamii</strong>, tunaweza kuunganisha biashara, shule, au kikundi chako na mfumo unaotuma vikumbusho vya madeni, ada, na vikao kwa SMS kiotomatiki bila kukumbushwa na mtu.
          </p>
          <Link
            href="/mawasiliano?package=Custom%20System%20%26%20FinTech%20API&price=TZS%20900%2C000%2B"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg"
          >
            <span>Anza Mazungumzo Kuhusu Mfumo Wako</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
