'use client';

import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function TermsPage() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-slate-300">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{isEn ? 'Back to Home' : 'Rudi Nyumbani'}</span>
      </Link>

      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-bold text-blue-400 bg-blue-950/60 border border-blue-800/50 rounded-full">
            <FileText className="w-4 h-4" />
            <span>{isEn ? 'Terms & Conditions' : 'Vigezo & Masharti'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            {isEn ? 'Terms of Service' : 'Masharti ya Huduma (Terms of Service)'}
          </h1>
          <p className="text-xs text-slate-400">
            {isEn
              ? 'Last updated: December 2026 • Vifani Digital'
              : 'Imesasishwa mwisho: Desemba 2026 • Vifani Digital'}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '1. Acceptance of Terms' : '1. Kukubali Masharti'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn ? (
              <>
                By accessing the Vifani Digital website or ordering our services (including custom website/software development or subscribing to ready-made platforms such as <em>Vifani Jamii</em> and <em>Vifani Wi-Fi</em>), you agree to the terms and conditions outlined herein.
              </>
            ) : (
              <>
                Kwa kutumia tovuti ya Vifani Digital au kuagiza huduma zetu (ikiwemo uundaji wa tovuti, mifumo maalum, au matumizi ya mifumo iliyopo kama <em>Vifani Jamii</em> na <em>Vifani Wi-Fi</em>), unakubaliana na vigezo na masharti yaliyoainishwa hapa.
              </>
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '2. Payments & Project Initiation' : '2. Malipo na Uanzishaji wa Miradi'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn
              ? 'For custom website or software development projects, an initial 50% deposit is required to initiate development and domain registration, with the remaining 50% balance payable prior to final live deployment. For subscribers using existing SaaS platforms, billing follows agreed service terms.'
              : 'Kwa miradi ya kutengeneza tovuti au mifumo mipya, malipo ya awali ya asilimia 50% yanahitajika ili kuanza kazi na usajili wa vikoa (Domains), na asilimia 50% iliyobaki hukamilishwa kabla ya mfumo kuzinduliwa rasmi hewani. Kwa watumiaji wa mifumo iliyopo (SaaS), malipo hufanyika kulingana na makubaliano ya huduma zilizochaguliwa.'}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '3. Ownership of Systems & Data' : '3. Umiliki wa Mifumo na Maudhui'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn ? (
              <>
                Upon full payment for a custom project, you retain 100% ownership of your website, domain (.co.tz / .com), and business data. For subscription/SaaS platforms (such as <em>Vifani Jamii</em>), Vifani Digital retains ownership of the core software infrastructure while the client owns all their group or business records.
              </>
            ) : (
              <>
                Mara baada ya kukamilisha malipo yote ya mradi wako maalum, unakuwa na umiliki kamili wa tovuti, kikoa (.co.tz / .com), na data zako zote. Kwa mifumo ya kukodisha/makubaliano (kama <em>Vifani Jamii</em>), Vifani Digital inabaki kuwa mmiliki wa mfumo mama huku mteja akimiliki data za kikundi au biashara yake.
              </>
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '4. Technical Support' : '4. Msaada wa Kiufundi (Support)'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn
              ? 'We provide free post-launch technical support for the duration specified in your selected package. Major feature additions outside the initial scope are quoted transparently as separate upgrades.'
              : 'Tunatoa msaada wa kiufundi wa bure kwa kipindi kilichoainishwa kwenye kifurushi chako baada ya uzinduzi. Maboresho makubwa ya ziada nje ya makubaliano ya awali yatafanyiwa makadirio mapya kwa uwazi.'}
          </p>
        </section>
      </div>
    </div>
  );
}
