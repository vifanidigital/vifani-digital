import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Sera ya Faragha (Privacy Policy)',
  description: 'Sera ya utunzaji na ulinzi wa taarifa za wateja na watumiaji wa mifumo ya Vifani Digital.',
};

export default function PrivacyPage() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>Usalama & Faragha ya Taarifa</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            Sera ya Faragha (Privacy Policy)
          </h1>
          <p className="text-xs text-slate-400">Imesasishwa mwisho: Desemba 2026 • Vifani Digital</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Utangulizi</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Vifani Digital (&ldquo;sisi&rdquo;, &ldquo;kampuni yetu&rdquo;) inaheshimu na kulinda faragha ya wateja wetu, watumiaji wa tovuti yetu, na watumiaji wa programu zetu za simu na mifumo ya kidijitali (ikiwemo <em>Vifani Jamii</em> na huduma za <em>Vifani Wi-Fi</em>). Sera hii inaeleza namna tunavyokusanya, kutumia, na kulinda taarifa zako.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Taarifa Tunazokusanya</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Tunakusanya taarifa ambazo unatupatia kwa hiari unapoomba huduma, kujaza fomu za mawasiliano, au kujisajili kwenye mifumo yetu. Taarifa hizi zinaweza kujumuisha:
          </p>
          <ul className="list-disc list-inside text-sm text-slate-400 space-y-1.5 pl-2">
            <li>Jina kamili au jina la kampuni/taasisi yako.</li>
            <li>Namba ya simu (kwa ajili ya mawasiliano ya WhatsApp na SMS za mfumo).</li>
            <li>Anwani ya barua pepe (Email) kwa ajili ya mawasiliano rasmi na risiti.</li>
            <li>Taarifa za kiufundi zinazohitajika ili kukamilisha mradi wako (kama majina ya vikoa/domains).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Matumizi ya Taarifa Zako</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Taarifa tunazokusanya zinatumika pekee kwa ajili ya kutoa huduma ulizoomba, kutuma taarifa na vikumbusho muhimu kupitia mifumo yetu (kama SMS za vikao na marejesho kwenye <em>Vifani Jamii</em>), na kuboresha ubora wa huduma zetu. <strong>Hatuuzi wala kusambaza taarifa zako kwa wahusika wengine</strong> isipokuwa pale inapohitajika kisheria au kukamilisha malipo/usajili ulioidhinisha.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Usalama wa Data</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Tunatumia teknolojia za kisasa za usimbaji fiche (SSL/HTTPS Encryption) na seva zenye ulinzi mkali kuhakikisha taarifa zako za kibiashara na kifedha ziko salama dhidi ya udukuzi au upotevu.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">5. Mawasiliano Kuhusu Faragha</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Kama una swali lolote kuhusu sera hii au unataka taarifa zako zifutwe kwenye mifumo yetu, wasiliana nasi kupitia barua pepe: <strong className="text-white">vifanidigital@gmail.com</strong> au simu: <strong className="text-white">+255 750 333 572</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
