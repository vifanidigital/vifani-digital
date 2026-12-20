'use client';

import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function PrivacyPage() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>{isEn ? 'Data Security & Privacy' : 'Usalama & Faragha ya Taarifa'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            {isEn ? 'Privacy Policy' : 'Sera ya Faragha (Privacy Policy)'}
          </h1>
          <p className="text-xs text-slate-400">
            {isEn
              ? 'Last updated: December 2026 • Vifani Digital'
              : 'Imesasishwa mwisho: Desemba 2026 • Vifani Digital'}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '1. Introduction' : '1. Utangulizi'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn ? (
              <>
                Vifani Digital (&ldquo;we&rdquo;, &ldquo;our company&rdquo;) respects and protects the privacy of our clients, website visitors, and users of our mobile applications and digital platforms (including <em>Vifani Jamii</em> and <em>Vifani Wi-Fi</em>). This policy explains how we collect, use, and safeguard your information.
              </>
            ) : (
              <>
                Vifani Digital (&ldquo;sisi&rdquo;, &ldquo;kampuni yetu&rdquo;) inaheshimu na kulinda faragha ya wateja wetu, watumiaji wa tovuti yetu, na watumiaji wa programu zetu za simu na mifumo ya kidijitali (ikiwemo <em>Vifani Jamii</em> na huduma za <em>Vifani Wi-Fi</em>). Sera hii inaeleza namna tunavyokusanya, kutumia, na kulinda taarifa zako.
              </>
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '2. Information We Collect' : '2. Taarifa Tunazokusanya'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn
              ? 'We collect information that you voluntarily provide when requesting a service, submitting contact forms, or registering on our platforms. This information may include:'
              : 'Tunakusanya taarifa ambazo unatupatia kwa hiari unapoomba huduma, kujaza fomu za mawasiliano, au kujisajili kwenye mifumo yetu. Taarifa hizi zinaweza kujumuisha:'}
          </p>
          <ul className="list-disc list-inside text-sm text-slate-400 space-y-1.5 pl-2">
            {isEn ? (
              <>
                <li>Your full name or company/institution name.</li>
                <li>Phone number (for WhatsApp communication and automated SMS notifications).</li>
                <li>Email address for official correspondence and digital receipts.</li>
                <li>Technical details required to complete your project (such as domain names).</li>
              </>
            ) : (
              <>
                <li>Jina kamili au jina la kampuni/taasisi yako.</li>
                <li>Namba ya simu (kwa ajili ya mawasiliano ya WhatsApp na SMS za mfumo).</li>
                <li>Anwani ya barua pepe (Email) kwa ajili ya mawasiliano rasmi na risiti.</li>
                <li>Taarifa za kiufundi zinazohitajika ili kukamilisha mradi wako (kama majina ya vikoa/domains).</li>
              </>
            )}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '3. How We Use Your Information' : '3. Matumizi ya Taarifa Zako'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn ? (
              <>
                Collected information is used strictly to deliver requested services, send important alerts and reminders via our systems (such as meeting and repayment SMS on <em>Vifani Jamii</em>), and improve service quality. <strong>We never sell or share your personal data with third parties</strong> except where required by law or to complete payments/registrations authorized by you.
              </>
            ) : (
              <>
                Taarifa tunazokusanya zinatumika pekee kwa ajili ya kutoa huduma ulizoomba, kutuma taarifa na vikumbusho muhimu kupitia mifumo yetu (kama SMS za vikao na marejesho kwenye <em>Vifani Jamii</em>), na kuboresha ubora wa huduma zetu. <strong>Hatuuzi wala kusambaza taarifa zako kwa wahusika wengine</strong> isipokuwa pale inapohitajika kisheria au kukamilisha malipo/usajili ulioidhinisha.
              </>
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '4. Data Security' : '4. Usalama wa Data'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn
              ? 'We implement modern encryption technologies (SSL/HTTPS) and secured cloud servers to protect your business and financial records against unauthorized access or loss.'
              : 'Tunatumia teknolojia za kisasa za usimbaji fiche (SSL/HTTPS Encryption) na seva zenye ulinzi mkali kuhakikisha taarifa zako za kibiashara na kifedha ziko salama dhidi ya udukuzi au upotevu.'}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            {isEn ? '5. Privacy Contact' : '5. Mawasiliano Kuhusu Faragha'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {isEn ? (
              <>
                If you have any questions about this policy or wish to have your records removed from our systems, contact us via email at <strong className="text-white">vifanidigital@gmail.com</strong> or phone at <strong className="text-white">+255 750 333 572</strong>.
              </>
            ) : (
              <>
                Kama una swali lolote kuhusu sera hii au unataka taarifa zako zifutwe kwenye mifumo yetu, wasiliana nasi kupitia barua pepe: <strong className="text-white">vifanidigital@gmail.com</strong> au simu: <strong className="text-white">+255 750 333 572</strong>.
              </>
            )}
          </p>
        </section>
      </div>
    </div>
  );
}