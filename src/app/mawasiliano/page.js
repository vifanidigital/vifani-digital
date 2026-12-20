'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import {
  Send,
  AlertCircle,
  MessageCircle,
  Sparkles,
  PhoneCall,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  RotateCcw,
} from 'lucide-react';

const SERVICE_TEMPLATES = {
  'Business Pro Website':
    'Habari Vifani Digital, nahitaji kutengenezewa Business Pro Website (TZS 450,000) yenye barua pepe za kiofisi. Jina la kampuni/taasisi yangu ni: ',
  'Starter Landing Page':
    'Habari Vifani Digital, nahitaji Starter Landing Page (TZS 180,000) kwa ajili ya kujitangaza mtandaoni. Biashara yangu inahusu: ',
  'E-Commerce & Online Store':
    'Habari Vifani Digital, nahitaji duka la mtandaoni (E-Commerce - TZS 650,000) lenye mfumo wa malipo ya simu. Bidhaa ninazouza ni: ',
  'Google Profile & Business Email':
    'Habari Vifani Digital, nahitaji kusajiliwa Google Business Profile na kutengenezewa Business Emails (TZS 80,000). Ofisi/duka langu lipo: ',
  'Matumizi ya Vifani Jamii (Vikoba SaaS)':
    'Habari Vifani Digital, tunahitaji kusajili kikundi chetu kwenye mfumo wa Vifani Jamii kwa makubaliano. Idadi ya wanachama wetu ni takriban: ',
  'Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)':
    'Habari Vifani Digital, nahitaji kutumia mfumo wenu wa kuuza Wi-Fi kwa vocha (Hotspot Billing) kwa makubaliano. Eneo langu lipo: ',
  'Custom System & FinTech API':
    'Habari Vifani Digital, nahitaji kutengenezewa mfumo maalum (Custom System) uliounganishwa na malipo ya simu/SMS. Lengo la mfumo huu ni: ',
  'IT Support & Wi-Fi Hotspot':
    'Habari Vifani Digital, nahitaji huduma za kiufundi za IT / Networking / CCTV. Maelezo ya tatizo au hitaji langu ni: ',
  'Huduma Nyingine Maalum':
    'Habari Vifani Digital, nahitaji ushauri na huduma maalum kuhusu: ',
};

function ContactFormContent() {
  const searchParams = useSearchParams();
  const selectedPackage = searchParams.get('package');
  const selectedPrice = searchParams.get('price');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Business Pro Website',
    price: '',
    message: SERVICE_TEMPLATES['Business Pro Website'],
    website_url: '',
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (selectedPackage) {
      const defaultMsg =
        SERVICE_TEMPLATES[selectedPackage] ||
        `Habari Vifani Digital, nahitaji huduma ya "${selectedPackage}"${
          selectedPrice ? ` (${selectedPrice})` : ''
        }. Tafadhali tuwasiliane ili tuanze.`;

      setFormData((prev) => ({
        ...prev,
        service: selectedPackage,
        price: selectedPrice || '',
        message: defaultMsg,
      }));
    }
  }, [selectedPackage, selectedPrice]);

  const validateForm = () => {
    const newErrors = {};
    const urlOrCodeRegex = /(https?:\/\/|www\.|\.com\/|\.net\/|\.org\/|<|>|script)/i;

    if (!formData.name.trim() || formData.name.trim().length < 3) {
      newErrors.name = 'Andika jina lako kamili au la kampuni (angalau herufi 3).';
    } else if (urlOrCodeRegex.test(formData.name)) {
      newErrors.name = 'Jina halipaswi kuwa na viungo (links) au alama zisizofaa.';
    }

    const cleanPhone = formData.phone.replace(/\s+/g, '');
    const tzPhoneRegex = /^(\+255|0)[67]\d{8}$/;
    if (!cleanPhone) {
      newErrors.phone = 'Namba ya simu (WhatsApp) ni lazima.';
    } else if (!tzPhoneRegex.test(cleanPhone)) {
      newErrors.phone = 'Weka namba sahihi ya Tanzania (mfano: 0750333572).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Weka anwani sahihi ya barua pepe (mfano: jina@gmail.com).';
    }

    if (!formData.message.trim() || formData.message.trim().length < 15) {
      newErrors.message = 'Eleza mahitaji yako kwa ufupi (angalau herufi 15).';
    } else if (urlOrCodeRegex.test(formData.message)) {
      newErrors.message = 'Hairuhusiwi kuweka viungo (links/URLs) kwenye ujumbe.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'service') {
        updated.message =
          SERVICE_TEMPLATES[value] ||
          `Habari Vifani Digital, nahitaji huduma ya "${value}". Tafadhali tuwasiliane ili tuanze.`;
      }
      return updated;
    });

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (field === 'service' && errors.message) {
      setErrors((prev) => ({ ...prev, message: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setServerError(data.message || 'Imeshindikana kutuma ombi. Jaribu tena.');
      }
    } catch {
      setServerError('Tatizo la mtandao limetokea. Tumia WhatsApp hapa pembeni.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'Business Pro Website',
      price: '',
      message: SERVICE_TEMPLATES['Business Pro Website'],
      website_url: '',
    });
    setErrors({});
  };

  const directWhatsappUrl = getWhatsAppUrl(
    'Habari Vifani Digital! Nahitaji kupata ushauri kuhusu huduma zenu.'
  );

  const autoWhatsappUrl = getWhatsAppUrl(
    `Habari Vifani Digital! Nimetuma ombi kwenye tovuti:\n• Jina: ${formData.name}\n• Huduma: ${formData.service}\n• Simu: ${formData.phone}`
  );
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <style jsx>{`
        @keyframes scalePop {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes drawCheck {
          0% { stroke-dashoffset: 48; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-pop {
          animation: scalePop 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-check {
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          animation: drawCheck 0.45s 0.25s ease-out forwards;
        }
      `}</style>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 pt-14 pb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-950/60 border border-blue-800/60 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Anza Mradi Wako Leo • Ushauri ni Bure</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
          Wasiliana Nasi &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Omba Huduma
          </span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Jaza fomu hii salama au wasiliana nasi moja kwa moja. Utapokea barua pepe ya uthibitisho papo hapo na mtaalamu wetu atakupigia simu.
        </p>
      </section>

      {/* Main Split Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-7 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-2">Mawasiliano ya Haraka</h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Unahitaji majibu ya haraka? Tumia njia mojawapo hapa chini kuzungumza na timu yetu moja kwa moja.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 hover:border-emerald-500 transition group"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">WhatsApp Business (24/7)</div>
                    <div className="text-xs text-emerald-400 font-semibold mt-0.5">+255 750 333 572</div>
                  </div>
                </a>

                <a
                  href="tel:+255750333572"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/50 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-950 border border-blue-800/60 flex items-center justify-center text-blue-400 shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Piga Simu Moja kwa Moja</div>
                    <div className="text-xs text-slate-400 mt-0.5">+255 750 333 572</div>
                  </div>
                </a>

                <a
                  href="mailto:vifanidigital@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-purple-500/50 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-purple-950 border border-purple-800/60 flex items-center justify-center text-purple-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Barua Pepe Rasmi</div>
                    <div className="text-xs text-slate-400 mt-0.5">vifanidigital@gmail.com</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                  <div className="w-11 h-11 rounded-xl bg-amber-950 border border-amber-800/60 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Makao Makuu</div>
                    <div className="text-xs text-slate-400 mt-0.5">Iringa, Tanzania (Huduma Nchi Nzima)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 flex items-start gap-3.5">
              <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-white block mb-1">Taarifa Zako Ziko Salama (SSL Protected)</strong>
                Fomu yetu inalindwa dhidi ya udukuzi na taarifa zako zinatumika pekee kukuhudumia.
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-8 sm:p-12 text-center shadow-2xl shadow-emerald-950/30">
                <div className="mx-auto mb-6 w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center shadow-xl shadow-emerald-500/30 ring-8 ring-emerald-500/15 animate-pop">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3.2"
                  >
                    <path
                      className="animate-check"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <span className="inline-block px-3.5 py-1 mb-3 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 rounded-full">
                  Imekamilika Kikamilifu
                </span>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Asante, {formData.name}!
                </h2>
                <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto mb-6 leading-relaxed">
                  Tumepokea ombi lako kuhusu <strong className="text-white">{formData.service}</strong>. Tumekutumia uthibitisho kwenye barua pepe yako (<strong className="text-emerald-400">{formData.email}</strong>) na tutakupigia simu hivi punde.
                </p>

                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 max-w-md mx-auto mb-8 text-xs text-slate-400 flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Muda wa majibu: Ndani ya saa chache (Simu au WhatsApp)</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a
                    href={autoWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-4 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Endelea WhatsApp Haraka</span>
                  </a>

                  <button
                    onClick={resetForm}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-6 py-4 rounded-xl transition flex items-center justify-center gap-2 text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Tuma Ombi Lingine</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-slate-900/80 border border-slate-800 p-7 sm:p-10 rounded-3xl space-y-6 shadow-xl"
              >
                {selectedPackage && (
                  <div className="bg-blue-950/60 border border-blue-500/40 rounded-2xl p-4 flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-blue-400 shrink-0" />
                    <div>
                      <p className="text-[11px] text-blue-300 uppercase font-bold tracking-wider">
                        Huduma Uliyochagua
                      </p>
                      <p className="text-sm text-white font-bold">
                        {selectedPackage}{' '}
                        {selectedPrice && <span className="text-emerald-400">({selectedPrice})</span>}
                      </p>
                    </div>
                  </div>
                )}

                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="website_url"
                    tabIndex="-1"
                    autoComplete="off"
                    value={formData.website_url}
                    onChange={(e) => handleChange('website_url', e.target.value)}
                  />
                </div>

                {/* Row 1: Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Jina Kamili / Kampuni <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`w-full bg-slate-950 border rounded-xl px-4 py-3.5 text-sm text-white outline-none transition ${
                        errors.name ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                      }`}
                      placeholder="Mfano: Baraka Mwambene"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Namba ya Simu (WhatsApp) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      maxLength={15}
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={`w-full bg-slate-950 border rounded-xl px-4 py-3.5 text-sm text-white outline-none transition ${
                        errors.phone ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                      }`}
                      placeholder="Mfano: 0750333572"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email & Service */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Barua Pepe (Email) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      maxLength={100}
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`w-full bg-slate-950 border rounded-xl px-4 py-3.5 text-sm text-white outline-none transition ${
                        errors.email ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                      }`}
                      placeholder="jina@gmail.com"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Huduma Unayohitaji <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-sm text-white focus:border-blue-500 outline-none"
                    >
                      {selectedPackage && !SERVICE_TEMPLATES[selectedPackage] && (
                        <option value={selectedPackage}>{selectedPackage}</option>
                      )}
                      <option value="Business Pro Website">Business Pro Website (TZS 450,000)</option>
                      <option value="Starter Landing Page">Starter Landing Page (TZS 180,000)</option>
                      <option value="E-Commerce & Online Store">E-Commerce & Online Store (TZS 650,000)</option>
                      <option value="Google Profile & Business Email">Google Profile & Business Email (TZS 80,000)</option>
                      <option value="Matumizi ya Vifani Jamii (Vikoba SaaS)">Matumizi ya Vifani Jamii (Vikoba SaaS)</option>
                      <option value="Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)">Matumizi ya Mfumo wa Wi-Fi (Hotspot SaaS)</option>
                      <option value="Custom System & FinTech API">Custom System & FinTech API (TZS 900,000+)</option>
                      <option value="IT Support & Wi-Fi Hotspot">IT Support & Wi-Fi Hotspot (TZS 100,000+)</option>
                      <option value="Huduma Nyingine Maalum">Huduma Nyingine Maalum</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Message */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-semibold text-slate-300">
                      Maelezo ya Mradi Wako <span className="text-red-400">*</span>
                    </label>
                    <span className="text-xs text-slate-500">{formData.message.length}/1000</span>
                  </div>
                  <textarea
                    rows="4"
                    maxLength={1000}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`w-full bg-slate-950 border rounded-xl px-4 py-3.5 text-sm text-white outline-none transition ${
                      errors.message ? 'border-red-500' : 'border-slate-800 focus:border-blue-500'
                    }`}
                    placeholder="Eleza kwa ufupi unachohitaji (usiweke links/URLs)..."
                  ></textarea>
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {serverError && (
                  <div className="flex items-center gap-2 text-red-400 bg-red-950/60 border border-red-800 p-4 rounded-xl text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25"
                >
                  <Send className="w-5 h-5" />
                  <span>{loading ? 'Inahakiki na Kutuma Ombi...' : 'Tuma Ombi Lako Sasa'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function MawasilianoPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-400">Inapakia fomu salama...</div>}>
      <ContactFormContent />
    </Suspense>
  );
}
