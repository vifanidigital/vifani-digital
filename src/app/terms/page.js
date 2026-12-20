import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Masharti ya Huduma (Terms of Service)',
  description: 'Vigezo na masharti ya matumizi ya huduma na mifumo ya Vifani Digital.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-slate-300">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Rudi Nyumbani</span>
      </Link>

      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-bold text-blue-400 bg-blue-950/60 border border-blue-800/50 rounded-full">
            <FileText className="w-4 h-4" />
            <span>Vigezo & Masharti</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            Masharti ya Huduma (Terms of Service)
          </h1>
          <p className="text-xs text-slate-400">Imesasishwa mwisho: Desemba 2026 • Vifani Digital</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Kukubali Masharti</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Kwa kutumia tovuti ya Vifani Digital au kuagiza huduma zetu (ikiwemo uundaji wa tovuti, mifumo maalum, au matumizi ya mifumo iliyopo kama <em>Vifani Jamii</em> na <em>Vifani Wi-Fi</em>), unakubaliana na vigezo na masharti yaliyoainishwa hapa.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Malipo na Uanzishaji wa Miradi</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Kwa miradi ya kutengeneza tovuti au mifumo mipya, malipo ya awali ya asilimia 50% yanahitajika ili kuanza kazi na usajili wa vikoa (Domains), na asilimia 50% iliyobaki hukamilishwa kabla ya mfumo kuzinduliwa rasmi hewani. Kwa watumiaji wa mifumo iliyopo (SaaS), malipo hufanyika kulingana na makubaliano ya huduma zilizochaguliwa.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Umiliki wa Mifumo na Maudhui</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Mara baada ya kukamilisha malipo yote ya mradi wako maalum, unakuwa na umiliki kamili wa tovuti, kikoa (.co.tz / .com), na data zako zote. Kwa mifumo ya kukodisha/makubaliano (kama <em>Vifani Jamii</em>), Vifani Digital inabaki kuwa mmiliki wa mfumo mama huku mteja akimiliki data za kikundi au biashara yake.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Msaada wa Kiufundi (Support)</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Tunatoa msaada wa kiufundi wa bure kwa kipindi kilichoainishwa kwenye kifurushi chako baada ya uzinduzi. Maboresho makubwa ya ziada nje ya makubaliano ya awali yatafanyiwa makadirio mapya kwa uwazi.
          </p>
        </section>
      </div>
    </div>
  );
}
