'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import { servicesData } from '@/lib/services';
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
  const { lang } = useLanguage();
  const currentLang = lang === 'en' ? 'en' : 'sw';
  const isEn = currentLang === 'en';

  const whatsappCustomQuoteUrl = getWhatsAppUrl(
    isEn
      ? 'Hello Vifani Digital! I need a custom price quotation for my project.'
      : 'Habari Vifani Digital! Nahitaji makadirio ya bei (Quotation) kwa ajili ya mradi wangu.'
  );

  const filteredPackages =
    activeTab === 'all'
      ? servicesData.packages
      : servicesData.packages.filter((pkg) => pkg.category === activeTab);

  const renderAddonIcon = (type) => {
    switch (type) {
      case 'globe':
        return <Globe className="w-6 h-6 text-blue-400" />;
      case 'message':
        return <MessageSquare className="w-6 h-6 text-emerald-400" />;
      case 'server':
        return <Server className="w-6 h-6 text-purple-400" />;
      case 'wrench':
      default:
        return <Wrench className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 1. Header Section */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-950/60 border border-blue-800/60 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {isEn
              ? 'Transparent Packages • No Hidden Fees'
              : 'Vifurushi Vya Uwazi • Hakuna Gharama Zilizofichwa'}
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">
          {isEn ? (
            <>
              Services & Packages by{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Vifani Digital
              </span>
            </>
          ) : (
            <>
              Huduma & Vifurushi Vya{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Vifani Digital
              </span>
            </>
          )}
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg mb-10">
          {isEn
            ? 'Choose a package that matches your business stage. Clicking any package automatically pre-fills your request form.'
            : 'Chagua kifurushi kinachoendana na hatua ya biashara yako. Ukibonyeza kifurushi chochote, mfumo utajaza taarifa zake moja kwa moja kwenye fomu ya maombi.'}
        </p>

        {/* Category Filter Tabs */}
        <div className="inline-flex flex-wrap justify-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              activeTab === 'all' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isEn
              ? `All Services (${servicesData.packages.length})`
              : `Huduma Zote (${servicesData.packages.length})`}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('web')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              activeTab === 'web' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isEn ? 'Websites & E-Commerce' : 'Tovuti & E-Commerce'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('systems')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              activeTab === 'systems' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isEn ? 'Systems, FinTech & IT' : 'Mifumo, FinTech & IT'}
          </button>
        </div>
      </section>
      {/* 2. Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredPackages.map((pkg) => {
            const content = pkg[currentLang];
            const bookingUrl = `/mawasiliano?package=${encodeURIComponent(pkg.name)}&price=${encodeURIComponent(pkg.price)}`;

            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-8 border flex flex-col justify-between transition duration-300 relative ${
                  pkg.highlight
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950/30 border-blue-500 shadow-2xl shadow-blue-950/50 lg:-translate-y-3 hover:lg:-translate-y-4'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:-translate-y-1'
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg whitespace-nowrap">
                    {isEn ? '★ Most Popular Package' : '★ Inayopendwa Zaidi (Popular)'}
                  </div>
                )}

                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{pkg.name}</h2>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">{content.desc}</p>

                  <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 mb-6">
                    <div className="text-3xl font-extrabold text-white">{pkg.price}</div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mt-1.5">
                      <span>{content.period}</span>
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {content.delivery}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {content.features.map((feat, i) => (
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
                  <span>{isEn ? 'Select This Package' : 'Chagua Kifurushi Hiki'}</span>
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
              <h3 className="font-bold text-white mb-1">
                {isEn ? '100% Project Ownership' : 'Umiliki Kamili wa Kazi'}
              </h3>
              <p className="text-sm text-slate-400">
                {isEn
                  ? 'Your domain, emails, and system are registered under your name.'
                  : 'Domain, email, na mfumo wako vinasajiliwa kwa jina lako.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-emerald-950/70 border border-emerald-800/50 rounded-xl text-emerald-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">
                {isEn ? 'On-Time Delivery' : 'Tunakabidhi Kwa Wakati'}
              </h3>
              <p className="text-sm text-slate-400">
                {isEn
                  ? 'We stick to agreed timelines and give progress updates at every step.'
                  : 'Tunazingatia muda tulioahidi na kukupa mrejesho kila hatua.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-950/70 border border-purple-800/50 rounded-xl text-purple-400 shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">
                {isEn ? 'Free Training & Support' : 'Mafunzo & Support Bure'}
              </h3>
              <p className="text-sm text-slate-400">
                {isEn
                  ? 'We train your team step-by-step on how to manage your system.'
                  : 'Tunakufundisha jinsi ya kutumia mfumo wako hatua kwa hatua.'}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* 4. Feature Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {isEn ? 'Compare Website Packages' : 'Linganisha Vifurushi Vya Tovuti'}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            {isEn
              ? 'See a detailed breakdown of what is included in each website tier.'
              : 'Angalia kwa undani kile unachopata kwenye kila kifurushi cha tovuti.'}
          </p>
        </div>

        <div className="overflow-x-auto bg-slate-900/50 border border-slate-800 rounded-2xl">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900">
                <th className="p-4 text-sm font-bold text-slate-300">
                  {isEn ? 'Feature' : 'Kipengele (Feature)'}
                </th>
                <th className="p-4 text-sm font-bold text-white text-center">Starter Page</th>
                <th className="p-4 text-sm font-bold text-blue-400 text-center">Business Pro ★</th>
                <th className="p-4 text-sm font-bold text-white text-center">E-Commerce</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-sm">
              {servicesData.comparisonRows.map((item, i) => {
                const row = item[currentLang];
                return (
                  <tr key={i} className="hover:bg-slate-900/40">
                    <td className="p-4 text-slate-300 font-medium">{row.feature}</td>
                    <td className="p-4 text-center text-slate-400">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : (
                          <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                        )
                      ) : (
                        row.starter
                      )}
                    </td>
                    <td className="p-4 text-center text-white font-semibold bg-blue-950/10">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : (
                          <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                        )
                      ) : (
                        row.pro
                      )}
                    </td>
                    <td className="p-4 text-center text-slate-300">
                      {typeof row.ecom === 'boolean' ? (
                        row.ecom ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : (
                          <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                        )
                      ) : (
                        row.ecom
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Add-Ons Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {isEn ? 'Optional Add-Ons' : 'Huduma za Ziada (Add-Ons)'}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            {isEn
              ? 'You can add any of these services to your package at any time.'
              : 'Unaweza kuongeza huduma hizi kwenye kifurushi chako wakati wowote.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.addons.map((addon) => {
            const content = addon[currentLang];
            return (
              <div key={addon.id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center mb-4">
                  {renderAddonIcon(addon.iconType)}
                </div>
                <h3 className="font-bold text-white mb-1">{content.title}</h3>
                <p className="text-blue-400 text-sm font-bold mb-3">{content.price}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{content.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. How We Work (4-Step Process) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {isEn ? 'How We Work' : 'Jinsi Tunavyofanya Kazi'}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            {isEn
              ? '4 simple steps from your idea to launching your live system.'
              : 'Hatua 4 rahisi kuanzia wazo lako hadi mfumo kuanza kufanya kazi.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: isEn ? 'Consultation & Scope' : 'Ushauri & Mahitaji',
              desc: isEn
                ? 'Tell us your business goal and we recommend the best technical solution.'
                : 'Unatueleza lengo la biashara yako na tunakushauri suluhisho bora.',
            },
            {
              step: '02',
              title: isEn ? '50% Initial Deposit' : 'Malipo ya Awali (50%)',
              desc: isEn
                ? 'Pay a 50% deposit so we register your domain and begin development immediately.'
                : 'Unalipa asilimia 50 ya gharama ili tuanze usajili na uundaji mara moja.',
            },
            {
              step: '03',
              title: isEn ? 'Build & Live Preview' : 'Uundaji & Majaribio',
              desc: isEn
                ? 'We build your system and share a preview link for your review and feedback.'
                : 'Tunatengeneza mfumo na kukupa link ya kuukagua na kutoa maoni yako.',
            },
            {
              step: '04',
              title: isEn ? 'Launch & Training' : 'Uzinduzi & Mafunzo',
              desc: isEn
                ? 'Complete the remaining balance, we launch live, and train your team.'
                : 'Unakamilisha malipo yaliyobaki, tunauweka hewani, na tunakufundisha kuutumia.',
            },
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
            {isEn ? 'Need a Custom System Not Listed Here?' : 'Unahitaji Mfumo Maalum Usiokuwepo Hapa?'}
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            {isEn
              ? 'Contact us for a tailored quotation based on your institution or company requirements.'
              : 'Wasiliana nasi tukuandalie makadirio ya bei (Quotation) kulingana na mahitaji halisi ya taasisi au kampuni yako.'}
          </p>
          <a
            href={whatsappCustomQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{isEn ? 'Chat With Us on WhatsApp' : 'Zungumza Nasi WhatsApp'}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
