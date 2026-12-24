'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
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
  TrendingUp,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';

const SYSTEM_FEATURES = {
  'Vifani Jamii (Vikoba)': [
    { sw: 'Utunzaji wa Hisa & Mikopo', en: 'Shares & Loan Record Management' },
    { sw: 'SMS za Vikumbusho vya Madeni', en: 'Automated Debt Reminder SMS' },
    { sw: 'Taarifa za Vikao Kiotomatiki', en: 'Automated Meeting Alerts' },
    { sw: 'Ripoti za Fedha za Kila Mwezi', en: 'Monthly Financial Reports' },
  ],
  'Vifani Wi-Fi Hotspot': [
    { sw: 'Uuzaji wa Wi-Fi kwa Vocha (Muda/Data)', en: 'Voucher-Based Wi-Fi Billing (Time/Data)' },
    { sw: 'Ukurasa Maalum wa Kuingia (Captive Portal)', en: 'Custom Branded Captive Portal' },
    { sw: 'Udhibiti wa Kasi (Bandwidth Control)', en: 'Per-User Bandwidth Speed Control' },
    { sw: 'Ripoti za Mauzo ya Vocha Kila Siku', en: 'Daily Voucher Sales Reports' },
  ],
};

export default function MiradiPage() {
  const [filter, setFilter] = useState('all');
  const [demoSent, setDemoSent] = useState(false);
  const [voucherCode, setVoucherCode] = useState('VFN-8492');
  const [voucherActivated, setVoucherActivated] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState('Vifani Jamii (Vikoba)');
  const [selectedFeatures, setSelectedFeatures] = useState([
    'Utunzaji wa Hisa & Mikopo',
    'SMS za Vikumbusho vya Madeni',
  ]);

  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const handleSystemSwitch = (sys) => {
    setSelectedSystem(sys);
    setSelectedFeatures([SYSTEM_FEATURES[sys][0].sw]);
  };

  const toggleFeature = (feat) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };
  const projects = [
    {
      id: 'aura-radio',
      title: 'Aura Radio Online (aura.or.tz)',
      category: 'web',
      badge: 'Online Radio & Web Platform',
      status: isEn ? 'Live Online (Production)' : 'Iko Hewani (Live Production)',
      liveUrl: 'https://aura.or.tz',
      canSubscribe: false,
      impact: isEn
        ? '24/7 uninterrupted global audio streaming accessible on any smartphone or PC.'
        : 'Matangazo mubashara saa 24 yanayowafikia wasikilizaji popote duniani kwenye simu na PC.',
      desc: isEn
        ? 'A modern online radio streaming platform enabling listeners worldwide to tune into 24/7 live audio broadcasts seamlessly across mobile phones and desktops.'
        : 'Jukwaa la kisasa la redio ya mtandaoni (Online Radio Streaming) linalowezesha wasikilizaji kusikiliza matangazo mubashara (Live Stream) saa 24 kupitia simu na kompyuta popote duniani.',
      highlights: isEn
        ? [
            'Reliable 24/7 live audio streaming infrastructure',
            'Modern, fast-loading responsive website for mobile and desktop',
            'Official (.or.tz) domain registration and broadcast server setup',
            'Clean user interface allowing listeners to follow live shows easily',
          ]
        : [
            'Mfumo imara wa kurusha matangazo mubashara (24/7 Audio Streaming)',
            'Tovuti ya kisasa inayofunguka kwa kasi kwenye simu na kompyuta',
            'Usajili wa kikoa rasmi (.or.tz) na mipangilio ya seva ya matangazo',
            'Muonekano rahisi unaowezesha wasikilizaji kufuatilia vipindi',
          ],
      tech: ['Web Streaming', 'Linux VPS', 'AzuraCast', 'Domain & DNS (.or.tz)'],
      quoteLink: `/mawasiliano?package=${encodeURIComponent('Business Pro Website')}`,
    },
    {
      id: 'vifani-jamii',
      title: isEn
        ? 'Vifani Jamii — Vikoba & SACCOS Management System'
        : 'Vifani Jamii — Mfumo wa Vikoba & SACCOS',
      category: 'fintech',
      badge: 'FinTech SaaS & SMS Automation',
      status: isEn ? 'Ready for Onboarding (SaaS)' : 'Tayari kwa Usajili (SaaS)',
      liveUrl: null,
      canSubscribe: true,
      subscribeLink: `/mawasiliano?package=${encodeURIComponent('Matumizi ya Vifani Jamii (Vikoba SaaS)')}`,
      subscribeLabel: isEn ? 'Register Group on Vifani Jamii' : 'Sajili Kikundi Kwenye Vifani Jamii',
      impact: isEn
        ? 'Eliminates manual ledger errors and reduces late loan repayments through automated SMS reminders.'
        : 'Huondoa makosa ya daftari na kupunguza ucheleweshaji wa marejesho ya mikopo kupitia SMS za kiotomatiki.',
      desc: isEn
        ? 'A complete digital platform for managing community savings groups (Vikoba), member shares, contributions, loans, and repayments—integrated with automated SMS notifications.'
        : 'Mfumo kamili wa kidijitali wa kutunza kumbukumbu za vikundi vya kijamii (Vikoba), hisa, michango, mikopo, na marejesho, ukiwa umeunganishwa na mfumo wa SMS za kiotomatiki.',
      highlights: isEn
        ? [
            'Digital tracking of member records, shares, loans, and interest',
            'Integrated with Bulk SMS API for instant transaction receipts',
            'Automated SMS reminders for loan repayments before due dates',
            'Automated group meeting notifications sent to all members',
          ]
        : [
            'Utunzaji wa kumbukumbu za wanachama, hisa, mikopo, na riba',
            'Imeunganishwa na Bulk SMS API kwa ajili ya risiti za miamala',
            'Automation ya kutuma vikumbusho (Reminders) vya madeni kabla ya tarehe',
            'Taarifa za kiotomatiki za vikao vya kikundi kwa wanachama wote',
          ],
      tech: ['Node.js', 'Express', 'MySQL', 'Bulk SMS API', 'Automated Cron Jobs'],
      quoteLink: `/mawasiliano?package=${encodeURIComponent('Custom System & FinTech API')}`,
    },
    {
      id: 'vifani-wifi',
      title: 'Vifani Hotspot Wi-Fi Billing System',
      category: 'network',
      badge: 'Networking & Captive Portal',
      status: isEn ? 'Ready for Onboarding (SaaS)' : 'Tayari kwa Usajili (SaaS)',
      liveUrl: null,
      canSubscribe: true,
      subscribeLink: `/mawasiliano?package=${encodeURIComponent('Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)')}`,
      subscribeLabel: isEn ? 'Connect Your Wi-Fi Business' : 'Unganisha Biashara Yako ya Wi-Fi',
      impact: isEn
        ? 'Automates 24/7 internet voucher sales and bandwidth control without needing a full-time attendant.'
        : 'Huendesha mauzo ya vocha za intaneti saa 24 na kudhibiti kasi bila kuhitaji msimamizi mlangoni.',
      desc: isEn
        ? 'A Wi-Fi hotspot management and billing system for residential areas, hostels, and local ISPs—featuring a custom captive portal with time and bandwidth limits.'
        : 'Mfumo wa usimamizi na uuzaji wa huduma za intaneti ya Wi-Fi kwa watumiaji wa mtaani, hostels, na makazi, ukiwa na ukurasa wa kuingia (Captive Portal) na udhibiti wa muda na kasi.',
      highlights: isEn
        ? [
            'Voucher-based internet package sales (Time & Data Limits)',
            'Custom-branded Captive Portal login page for users',
            'Per-user bandwidth speed management and control',
            'Flexible pricing based on network size and features needed',
          ]
        : [
            'Mfumo wa kuuza vifurushi vya intaneti kwa vocha (Time & Data Limits)',
            'Ukurasa maalum wa kuunganisha wateja (Custom Captive Portal)',
            'Udhibiti wa kasi ya intaneti (Bandwidth Management) kwa kila mtumiaji',
            'Unalipia kulingana na ukubwa wa mtandao na huduma unazohitaji',
          ],
      tech: ['MikroTik RouterOS', 'Hotspot Captive Portal', 'Network Security'],
      quoteLink: `/mawasiliano?package=${encodeURIComponent('IT Support & Wi-Fi Hotspot')}`,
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
          <span>
            {isEn
              ? 'Live Production & Ready-to-Use Platforms'
              : 'Miradi Iliyo Hewani & Mifumo Tayari Kutumika'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">
          {isEn ? (
            <>
              Our Work &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Active Systems
              </span>
            </>
          ) : (
            <>
              Kazi Zetu &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Mifumo Inayofanya Kazi
              </span>
            </>
          )}
        </h1>

        <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg mb-10">
          {isEn ? (
            <>
              Explore our live production work (<strong className="text-slate-200">aura.or.tz</strong>) or onboard your business onto our ready-made platforms (<strong className="text-slate-200">Vifani Jamii</strong> & <strong className="text-slate-200">Vifani Wi-Fi</strong>).
            </>
          ) : (
            <>
              Tazama kazi yetu iliyo hewani (<strong className="text-slate-200">aura.or.tz</strong>) au sajili biashara yako kwenye mifumo yetu iliyopo tayari (<strong className="text-slate-200">Vifani Jamii</strong> na <strong className="text-slate-200">Vifani Wi-Fi</strong>).
            </>
          )}
        </p>

        {/* Filter Buttons */}
        <div className="inline-flex flex-wrap justify-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'all' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isEn ? `All Projects (${projects.length})` : `Miradi Yote (${projects.length})`}
          </button>
          <button
            type="button"
            onClick={() => setFilter('web')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'web' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isEn ? 'Live Web & Media' : 'Tovuti Live & Media'}
          </button>
          <button
            type="button"
            onClick={() => setFilter('fintech')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'fintech' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Vifani Jamii & SMS
          </button>
          <button
            type="button"
            onClick={() => setFilter('network')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'network' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isEn ? 'Networking & Wi-Fi' : 'Mitandao & Wi-Fi'}
          </button>
        </div>
      </section>
      {/* 2. Featured Projects List */}
      <section className="max-w-6xl mx-auto px-4 py-8 space-y-10">
        {filteredProjects.map((proj) => (
          <div
            key={proj.id}
            className="bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 rounded-3xl p-8 sm:p-10 transition duration-300 shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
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

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">{proj.title}</h2>
                <p className="text-slate-300 text-base leading-relaxed mb-5">{proj.desc}</p>

                {/* Business Impact Box */}
                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 mb-6 flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-slate-300">
                    <strong className="text-white">
                      {isEn ? 'Business Impact: ' : 'Matokeo Kibiashara: '}
                    </strong>
                    {proj.impact}
                  </div>
                </div>

                <div className="space-y-2.5 mb-8">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    {isEn ? 'Key Features Built:' : 'Vipengele Vikuu Vilivyojengwa:'}
                  </h3>
                  {proj.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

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

              <div className="lg:w-80 bg-slate-950/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shrink-0 space-y-5">
                <div>
                  <div className="w-12 h-12 bg-blue-950/70 border border-blue-800/50 rounded-xl flex items-center justify-center text-blue-400 mb-4">
                    {proj.category === 'web' && <Radio className="w-6 h-6" />}
                    {proj.category === 'fintech' && <Users className="w-6 h-6 text-emerald-400" />}
                    {proj.category === 'network' && <Wifi className="w-6 h-6 text-amber-400" />}
                  </div>
                  <h4 className="font-bold text-white text-base mb-1.5">
                    {proj.canSubscribe
                      ? isEn
                        ? 'Start Using Today Without Waiting'
                        : 'Anza Kutumia Leo Bila Kusubiri'
                      : isEn
                      ? 'Need a Similar Platform?'
                      : 'Unahitaji Mfumo Kama Huu?'}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {proj.canSubscribe
                      ? isEn
                        ? 'Register your group or business on this ready-made platform under flexible usage terms, or request a custom build.'
                        : 'Sajili kikundi au biashara yako kwenye mfumo huu uliopo tayari kwa makubaliano ya matumizi, au uombe kutengenezewa wako maalum.'
                      : isEn
                      ? 'Visit the live site to test it, or request a similar platform tailored with your brand name and logo.'
                      : 'Tembelea tovuti iliyo hewani uijaribu, au uombe kutengenezewa mfumo kama huu wenye jina na nembo yako.'}
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                    >
                      <Globe className="w-4 h-4" />
                      <span>{isEn ? 'Visit Live Site (aura.or.tz)' : 'Tembelea Live (aura.or.tz)'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {proj.canSubscribe && (
                    <Link
                      href={proj.subscribeLink}
                      className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                    >
                      <KeyRound className="w-4 h-4 shrink-0" />
                      <span>{proj.subscribeLabel}</span>
                    </Link>
                  )}

                  <Link
                    href={proj.quoteLink}
                    className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 ${
                      proj.canSubscribe || proj.liveUrl
                        ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                    }`}
                  >
                    <span>{isEn ? 'Request Custom Build' : 'Omba Kutengenezewa Wako'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
      {/* 3. Interactive UI Previews */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <span className="text-blue-400 font-bold text-xs uppercase tracking-wider">
            {isEn ? 'Interactive UI Simulations' : 'Majaribio ya Muonekano wa Mifumo (UI Previews)'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            {isEn
              ? 'Test How Our Ready-Made Systems Work'
              : 'Jaribu Jinsi Mifumo Yetu Inavyofanya Kazi'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Vifani Jamii Live SMS & Ledger Preview */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                1. Vifani Jamii (Vikoba & SMS Preview)
              </span>
              <h3 className="text-xl font-bold text-white mt-2 mb-3">
                {isEn
                  ? 'Automated Member SMS Reminder'
                  : 'SMS ya Kiotomatiki Kwa Mwanachama'}
              </h3>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 mb-4 text-xs">
                <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-2 mb-2 font-semibold">
                  <span>Mwanachama: Amina J.</span>
                  <span className="text-emerald-400">Hisa: TZS 450,000</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Mkopo uliobaki: TZS 150,000</span>
                  <span className="text-amber-400">Rejesho: TZS 50,000 (Kesho)</span>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 mb-6">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3 border-b border-slate-900 pb-2">
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5" /> SENDER ID: VIFANI
                  </span>
                  <span>{isEn ? 'Just Now' : 'Sasa Hivi'}</span>
                </div>
                {demoSent ? (
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {isEn ? (
                      <>
                        Hello <strong className="text-white">Amina</strong>, reminder that your loan repayment of{' '}
                        <strong className="text-emerald-400">TZS 50,000</strong> in <em>Umoja Vikoba</em> is due tomorrow. Meeting is Saturday at 3:00 PM. Thank you!
                      </>
                    ) : (
                      <>
                        Habari <strong className="text-white">Amina</strong>, tunakukumbusha marejesho yako ya mkopo wa{' '}
                        <strong className="text-emerald-400">TZS 50,000</strong> katika <em>Umoja Vikoba</em> ni kesho. Kikao ni Jumamosi saa 9:00 alasiri. Asante!
                      </>
                    )}
                  </p>
                ) : (
                  <p className="text-sm text-slate-500 italic">
                    {isEn
                      ? 'Click below to simulate the automated SMS sent to Amina...'
                      : 'Bonyeza hapa chini uone SMS inayotumwa kiotomatiki kwa Amina...'}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDemoSent(!demoSent)}
              className="w-full py-3.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition"
            >
              {demoSent
                ? isEn
                  ? 'Reset SMS Preview'
                  : 'Futa Majaribio ya SMS'
                : isEn
                ? 'Simulate Reminder SMS'
                : 'Jaribu Kutuma SMS ya Ukumbusho'}
            </button>
          </div>

          {/* Right: Vifani Wi-Fi Captive Portal UI Mockup */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                2. Vifani Wi-Fi (Captive Portal Preview)
              </span>
              <h3 className="text-xl font-bold text-white mt-2 mb-3">
                {isEn
                  ? 'Customer Wi-Fi Login & Voucher Screen'
                  : 'Ukurasa wa Mteja Kuingia Wi-Fi Kwa Vocha'}
              </h3>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 mb-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Wifi className="w-4 h-4 text-amber-400" /> VIFANI HOTSPOT ZONE
                  </span>
                  <span className="text-[11px] text-emerald-400 font-semibold">High-Speed Fiber</span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-2">
                    <div className="text-xs font-bold text-white">Saa 2</div>
                    <div className="text-[11px] text-amber-400 font-semibold">TZS 500</div>
                  </div>
                  <div className="bg-slate-900 border border-amber-500/50 rounded-xl p-2">
                    <div className="text-xs font-bold text-white">Saa 24</div>
                    <div className="text-[11px] text-amber-400 font-semibold">TZS 1,500</div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-2">
                    <div className="text-xs font-bold text-white">Wiki 1</div>
                    <div className="text-[11px] text-amber-400 font-semibold">TZS 7,000</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={voucherCode}
                    onChange={(e) => {
                      setVoucherCode(e.target.value);
                      setVoucherActivated(false);
                    }}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono outline-none"
                    placeholder="Weka namba ya vocha..."
                  />
                  <button
                    type="button"
                    onClick={() => setVoucherActivated(true)}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition"
                  >
                    {isEn ? 'Connect' : 'Unganisha'}
                  </button>
                </div>

                {voucherActivated && (
                  <div className="mt-3 text-xs text-emerald-400 flex items-center gap-1.5 font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {isEn
                        ? `Voucher ${voucherCode} Active! Connected for 24 Hours.`
                        : `Vocha ${voucherCode} Imekubali! Umeunganishwa kwa Saa 24.`}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <Link
              href={`/mawasiliano?package=${encodeURIComponent('Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)')}`}
              className="w-full py-3.5 px-5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition text-center block"
            >
              {isEn ? 'Request This Wi-Fi System' : 'Omba Mfumo Huu wa Wi-Fi'}
            </Link>
          </div>
        </div>
      </section>
      {/* 4. Custom SaaS Agreement Builder & Onboarding */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">
                {isEn ? 'Flexible SaaS Subscription' : 'Tengeneza Makubaliano Yako (SaaS)'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isEn
                  ? 'Select the Features You Want the System to Handle'
                  : 'Chagua Huduma Unazotaka Mfumo Ukufanyie'}
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Instead of paying high upfront costs to build from scratch, subscribe to Vifani Jamii or Vifani Wi-Fi and pay only for the features your group or business uses.'
                  : 'Badala ya kulipa gharama kubwa kuanza upya, tumia Vifani Jamii au Vifani Wi-Fi na ulipie kulingana na huduma zinazotumika na kikundi au biashara yako.'}
              </p>

              {/* 3 Simple Onboarding Steps */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </span>
                  <span>
                    {isEn
                      ? 'Select your platform and required features'
                      : 'Chagua mfumo na huduma unazohitaji'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </span>
                  <span>
                    {isEn
                      ? 'We set up your account & branding within 24 hours'
                      : 'Tunakufungulia akaunti na jina lako ndani ya masaa 24'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    3
                  </span>
                  <span>
                    {isEn
                      ? 'Start managing members or selling Wi-Fi immediately'
                      : 'Anza kusimamia wanachama au kuuza Wi-Fi mara moja'}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-950/90 border border-slate-800 rounded-2xl p-6">
              <div className="flex gap-2 mb-5">
                {Object.keys(SYSTEM_FEATURES).map((sys) => (
                  <button
                    key={sys}
                    type="button"
                    onClick={() => handleSystemSwitch(sys)}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
                      selectedSystem === sys
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {sys}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5 mb-6">
                {SYSTEM_FEATURES[selectedSystem].map((feat) => {
                  const label = isEn ? feat.en : feat.sw;
                  const checked = selectedFeatures.includes(feat.sw);
                  return (
                    <label
                      key={feat.sw}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-sm transition ${
                        checked
                          ? 'bg-slate-900 border-blue-500/60 text-white'
                          : 'bg-slate-900/40 border-slate-800/80 text-slate-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFeature(feat.sw)}
                        className="accent-blue-500 w-4 h-4"
                      />
                      <span>{label}</span>
                    </label>
                  );
                })}
              </div>

              <Link
                href={`/mawasiliano?package=${encodeURIComponent(
                  selectedSystem === 'Vifani Jamii (Vikoba)'
                    ? 'Matumizi ya Vifani Jamii (Vikoba SaaS)'
                    : 'Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)'
                )}`}
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition text-center block"
              >
                {isEn
                  ? `Request Agreement (${selectedFeatures.length} Features Selected)`
                  : `Omba Makubaliano (Huduma ${selectedFeatures.length})`}
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* 5. Automation Highlight Banner */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-r from-blue-900/40 via-slate-900 to-emerald-900/30 border border-blue-800/50 rounded-3xl p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/50 rounded-full">
            <BellRing className="w-3.5 h-3.5" />
            <span>{isEn ? 'Power of SMS & Automation' : 'Nguvu ya SMS & Automation'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {isEn
              ? 'Turn Daily Tasks Into an Automated System'
              : 'Geuza Kazi za Kila Siku Kuwa Mfumo Unaojiendesha'}
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-sm sm:text-base leading-relaxed">
            {isEn ? (
              <>
                Just like we built for <strong className="text-white">Vifani Jamii</strong>, we can connect your business, school, or group to an automated SMS reminder system for debts, fees, and meetings.
              </>
            ) : (
              <>
                Kama tulivyofanya kwenye <strong className="text-white">Vifani Jamii</strong>, tunaweza kuunganisha biashara, shule, au kikundi chako na mfumo unaotuma vikumbusho vya madeni, ada, na vikao kwa SMS kiotomatiki bila kukumbushwa na mtu.
              </>
            )}
          </p>
          <Link
            href={`/mawasiliano?package=${encodeURIComponent('Custom System & FinTech API')}`}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg"
          >
            <span>
              {isEn ? 'Start a Conversation About Your System' : 'Anza Mazungumzo Kuhusu Mfumo Wako'}
            </span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
