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
  Layers,
} from 'lucide-react';

export default function MiradiPage() {
  const [filter, setFilter] = useState('all');
  const [demoSent, setDemoSent] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState('Vifani Jamii (Vikoba)');
  const [selectedFeatures, setSelectedFeatures] = useState([
    'Utunzaji wa Hisa & Mikopo',
    'SMS za Vikumbusho vya Madeni',
  ]);

  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const toggleFeature = (feat) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const projects = [
    {
      title: isEn
        ? 'Vifani Jamii — Vikoba & SACCOS Management System'
        : 'Vifani Jamii — Mfumo wa Vikoba & SACCOS',
      category: 'fintech',
      badge: 'FinTech SaaS & SMS Automation',
      status: isEn ? 'Ready to Use (Active)' : 'Inapatikana Kutumika (Ready to Use)',
      liveUrl: null,
      canSubscribe: true,
      subscribeLink:
        '/mawasiliano?package=Matumizi%20ya%20Vifani%20Jamii%20(Makubaliano)&price=Kulingana%20na%20Huduma',
      subscribeLabel: isEn ? 'Register to Use Vifani Jamii' : 'Jisajili Kutumia Vifani Jamii',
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
      quoteLink:
        '/mawasiliano?package=Mfumo%20Maalum%20wa%20Vikoba%20(Custom)&price=TZS%20900%2C000%2B',
    },
    {
      title: 'Aura Radio Online (aura.or.tz)',
      category: 'web',
      badge: 'Online Radio & Web Platform',
      status: isEn ? 'Live Online' : 'Live Hewani',
      liveUrl: 'https://aura.or.tz',
      canSubscribe: false,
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
      quoteLink:
        '/mawasiliano?package=Tovuti%20%26%20Online%20Radio%20Platform&price=TZS%20450%2C000%2B',
    },
    {
      title: 'Vifani Hotspot Wi-Fi Billing System',
      category: 'network',
      badge: 'Networking & Captive Portal',
      status: isEn ? 'Ready to Use (Active)' : 'Inapatikana Kutumika (Ready to Use)',
      liveUrl: null,
      canSubscribe: true,
      subscribeLink:
        '/mawasiliano?package=Matumizi%20ya%20Mfumo%20wa%20Wi-Fi%20(Makubaliano)&price=Kulingana%20na%20Huduma',
      subscribeLabel: isEn ? 'Connect Your Wi-Fi Business' : 'Unganisha Biashara Yako ya Wi-Fi',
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
      quoteLink:
        '/mawasiliano?package=Ufungaji%20wa%20Mfumo%20Mpya%20wa%20Wi-Fi&price=TZS%20150%2C000%2B',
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
              ? 'Live Projects & Ready-to-Use Platforms'
              : 'Miradi Halisi & Mifumo Iliyo Tayari Kutumika'}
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
              Request a custom-built system or subscribe to our ready-to-use platforms (
              <strong className="text-slate-200">Vifani Jamii</strong> &{' '}
              <strong className="text-slate-200">Vifani Wi-Fi</strong>) under flexible terms based on the features you need.
            </>
          ) : (
            <>
              Unaweza kuomba kutengenezewa mfumo wako mpya, au kuomba kutumia mifumo yetu iliyopo tayari (
              <strong className="text-slate-200">Vifani Jamii</strong> na{' '}
              <strong className="text-slate-200">Vifani Wi-Fi</strong>) kwa makubaliano kulingana na huduma unazohitaji.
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
            onClick={() => setFilter('fintech')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'fintech' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Vifani Jamii & SMS
          </button>
          <button
            type="button"
            onClick={() => setFilter('web')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              filter === 'web' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isEn ? 'Web & Online Media' : 'Tovuti & Online Media'}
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
        {filteredProjects.map((proj, index) => (
          <div
            key={index}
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
                <p className="text-slate-300 text-base leading-relaxed mb-6">{proj.desc}</p>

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
                        ? 'Register your group or business on this ready-made platform and pay based on the features you use, or request a custom build.'
                        : 'Unaweza kusajili kikundi au biashara yako kwenye mfumo huu uliopo tayari na kulipia kulingana na huduma unazotumia, au ukaomba kutengenezewa wako maalum.'
                      : isEn
                      ? 'We can build a similar platform tailored with your brand name, logo, and custom requirements.'
                      : 'Tunaweza kukutengenezea mfumo huu ukiwa na nembo, jina, na mahitaji maalum ya taasisi yako.'}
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
                      <span>{isEn ? 'Visit Live Website' : 'Tembelea Tovuti (Live)'}</span>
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
                    <span>{isEn ? 'Request Custom Build' : 'Omba Kutengenezewa Wako'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
      {/* 3. Interactive Live SMS Demo & Custom SaaS Builder */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Live SMS Demo */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                {isEn ? 'Interactive Live Preview' : 'Majaribio ya Moja kwa Moja (Live Preview)'}
              </span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                {isEn
                  ? 'See How Vifani Jamii Sends SMS Alerts'
                  : 'Ona Jinsi Vifani Jamii Inavyotuma SMS'}
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                {isEn
                  ? 'Click the button below to preview an automated reminder message sent directly to a member’s phone.'
                  : 'Bonyeza kitufe hapa chini uone mfano wa ujumbe ambao mwanachama hupokea kiotomatiki kwenye simu yake.'}
              </p>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 mb-6">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3 border-b border-slate-900 pb-2">
                  <span className="font-bold text-emerald-400">SENDER ID: VIFANI</span>
                  <span>{isEn ? 'Just Now' : 'Sasa Hivi'}</span>
                </div>
                {demoSent ? (
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {isEn ? (
                      <>
                        Hello <strong className="text-white">Amina</strong>, friendly reminder that your loan repayment of{' '}
                        <strong className="text-emerald-400">TZS 50,000</strong> in <em>Umoja Vikoba</em> is due tomorrow, 22nd. Also, our group meeting is this Saturday at 3:00 PM. Thank you!
                      </>
                    ) : (
                      <>
                        Habari <strong className="text-white">Amina</strong>, tunakukumbusha kuwa marejesho yako ya mkopo wa{' '}
                        <strong className="text-emerald-400">TZS 50,000</strong> katika kikundi cha <em>Umoja Vikoba</em> yanatarajiwa kufanyika kesho tarehe 22. Pia kikao kitafanyika Jumamosi saa 9:00 alasiri. Asante!
                      </>
                    )}
                  </p>
                ) : (
                  <p className="text-sm text-slate-500 italic">
                    {isEn
                      ? 'Click the button below to simulate an automated SMS reminder...'
                      : 'Bonyeza kitufe hapa chini kutuma ujumbe wa majaribio...'}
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
                  ? 'Clear Preview Message'
                  : 'Futa Ujumbe wa Majaribio'
                : isEn
                ? 'Simulate Reminder SMS'
                : 'Jaribu Kutuma SMS ya Ukumbusho'}
            </button>
          </div>

          {/* Right: Custom SaaS Agreement Builder */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {isEn ? 'Flexible SaaS Subscription' : 'Tengeneza Makubaliano Yako'}
              </span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                {isEn
                  ? 'Select the Features You Want the System to Handle'
                  : 'Chagua Huduma Unazotaka Mfumo Ukufanyie'}
              </h3>

              <div className="flex gap-2 mb-5">
                {['Vifani Jamii (Vikoba)', 'Vifani Wi-Fi Hotspot'].map((sys) => (
                  <button
                    key={sys}
                    type="button"
                    onClick={() => setSelectedSystem(sys)}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
                      selectedSystem === sys
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    {sys}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5 mb-6">
                {[
                  { sw: 'Utunzaji wa Hisa & Mikopo', en: 'Shares & Loan Record Management' },
                  { sw: 'SMS za Vikumbusho vya Madeni', en: 'Automated Debt Reminder SMS' },
                  { sw: 'Taarifa za Vikao Kiotomatiki', en: 'Automated Meeting Alerts' },
                  { sw: 'Uuzaji wa Wi-Fi kwa Vocha', en: 'Voucher-Based Wi-Fi Billing' },
                  { sw: 'Ripoti za Fedha za Kila Mwezi', en: 'Monthly Financial Reports' },
                ].map((feat) => {
                  const label = isEn ? feat.en : feat.sw;
                  const checked = selectedFeatures.includes(feat.sw);
                  return (
                    <label
                      key={feat.sw}
                      onClick={() => toggleFeature(feat.sw)}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-sm transition ${
                        checked
                          ? 'bg-slate-950 border-blue-500/60 text-white'
                          : 'bg-slate-950/50 border-slate-800/80 text-slate-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        className="accent-blue-500 w-4 h-4"
                      />
                      <span>{label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <Link
              href={`/mawasiliano?package=${encodeURIComponent(
                `${selectedSystem} (${selectedFeatures.join(', ')})`
              )}&price=${encodeURIComponent(isEn ? 'Custom Agreement' : 'Makubaliano ya Huduma')}`}
              className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition text-center block"
            >
              {isEn
                ? `Request Agreement for Selected Features (${selectedFeatures.length})`
                : `Omba Makubaliano Kwa Huduma Hizi (${selectedFeatures.length})`}
            </Link>
          </div>
        </div>
      </section>
      {/* 4. SaaS Explanation Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">
                {isEn ? 'Cost-Effective SaaS Option' : 'Chaguo Rahisi la Gharama (SaaS Model)'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {isEn
                  ? 'Use Our Ready-Made Platforms Under Flexible Terms'
                  : 'Tumia Mifumo Yetu Iliyopo Tayari Kwa Makubaliano'}
              </h2>
            </div>
            <Layers className="w-10 h-10 text-blue-500 hidden md:block shrink-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950/80 border border-slate-800/80 p-6 rounded-2xl">
              <h3 className="font-bold text-white text-lg mb-2 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-400" />
                <span>
                  {isEn
                    ? '1. Vifani Jamii (Vikoba & Groups)'
                    : '1. Mfumo wa Vifani Jamii (Vikoba & Vikundi)'}
                </span>
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {isEn ? (
                  <>
                    Instead of paying high upfront costs to build a new system from scratch, onboard your group onto{' '}
                    <strong className="text-slate-200">Vifani Jamii</strong>. Choose the exact features you need and pay based on agreed usage.
                  </>
                ) : (
                  <>
                    Badala ya kulipa gharama kubwa kutengeneza mfumo mpya, sajili kikundi chako kwenye{' '}
                    <strong className="text-slate-200">Vifani Jamii</strong>. Unachagua huduma unazotaka na unalipia kulingana na makubaliano ya matumizi.
                  </>
                )}
              </p>
              <Link
                href="/mawasiliano?package=Matumizi%20ya%20Vifani%20Jamii%20(Makubaliano)&price=Kulingana%20na%20Huduma"
                className="text-emerald-400 hover:text-emerald-300 text-sm font-bold inline-flex items-center gap-1.5"
              >
                <span>{isEn ? 'Apply to Use Vifani Jamii' : 'Omba Kutumia Vifani Jamii'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-slate-950/80 border border-slate-800/80 p-6 rounded-2xl">
              <h3 className="font-bold text-white text-lg mb-2 flex items-center gap-2">
                <Wifi className="w-5 h-5 text-amber-400" />
                <span>
                  {isEn
                    ? '2. Vifani Wi-Fi (Hotspot Billing)'
                    : '2. Mfumo wa Vifani Wi-Fi (Hotspot Billing)'}
                </span>
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {isEn
                  ? 'Have an internet connection and want to sell Wi-Fi vouchers to neighbors, tenants, or customers? Use our ready-made billing system under tailored terms.'
                  : 'Una mtandao wa intaneti na unataka kuuza Wi-Fi kwa vocha kwa majirani, wapangaji, au wateja wako? Tumia mfumo wetu uliopo tayari kwa makubaliano yanayolingana na idadi ya watumiaji.'}
              </p>
              <Link
                href="/mawasiliano?package=Matumizi%20ya%20Mfumo%20wa%20Wi-Fi%20(Makubaliano)&price=Kulingana%20na%20Huduma"
                className="text-amber-400 hover:text-amber-300 text-sm font-bold inline-flex items-center gap-1.5"
              >
                <span>{isEn ? 'Apply to Use Wi-Fi System' : 'Omba Kutumia Mfumo wa Wi-Fi'}</span>
                <ArrowRight className="w-4 h-4" />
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
            href="/mawasiliano?package=Custom%20System%20%26%20FinTech%20API&price=TZS%20900%2C000%2B"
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