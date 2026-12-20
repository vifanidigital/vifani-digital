import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const whatsappLink = getWhatsAppUrl('Habari Vifani Digital! Nimetembelea tovuti yenu na nahitaji msaada.');


  return (
    <>
      {/* Floating WhatsApp Button (Inaonekana chini kulia kwenye kurasa zote) */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Zungumza Nasi WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-2xl shadow-emerald-950/80 border border-emerald-400/30 transition-transform duration-300 hover:scale-110 flex items-center gap-2 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-sm font-bold">
          Chat WhatsApp
        </span>
      </a>

      {/* Main Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Vifani Digital Logo"
                className="w-9 h-9 rounded-xl object-cover"
              />
              <span className="text-xl font-extrabold text-white tracking-tight">
                Vifani <span className="text-blue-400">Digital</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mb-4">
              Tunajenga tovuti za kisasa, mifumo ya malipo ya simu, barua pepe za kiofisi, na suluhisho za IT zinazokuza biashara na taasisi Tanzania.
            </p>
          </div>

          {/* Column 2: Kurasa Muhimu */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Kurasa Muhimu
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Nyumbani
                </Link>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  Huduma & Vifurushi vya Bei
                </Link>
              </li>
              <li>
                <Link href="/miradi" className="hover:text-blue-400 transition">
                  Kazi Zetu & Mifumo (Portfolio)
                </Link>
              </li>
              <li>
                <Link href="/kuhusu" className="hover:text-blue-400 transition">
                  Kuhusu Sisi & Maswali (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/mawasiliano" className="hover:text-blue-400 transition">
                  Omba Huduma (Quotation)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Mifumo & Huduma */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Mifumo & Suluhisho
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/miradi" className="hover:text-emerald-400 transition">
                  Vifani Jamii (Mfumo wa Vikoba)
                </Link>
              </li>
              <li>
                <a
                  href="https://aura.or.tz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition inline-flex items-center gap-1"
                >
                  <span>Aura Radio Online</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  M-Pesa & AzamPay API Integration
                </Link>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  Business Email & Google Profile
                </Link>
              </li>
              <li>
                <Link href="/huduma" className="hover:text-blue-400 transition">
                  Hotspot Wi-Fi Billing & IT Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Mawasiliano */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Mawasiliano
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Iringa, Tanzania</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+255750333572" className="hover:text-white transition">
                  +255 750 333 572
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a href="mailto:vifanidigital@gmail.com" className="hover:text-white transition">
                  vifanidigital@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Legal Links */}
        <div className="max-w-7xl mx-auto px-4 border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 Vifani Digital. Haki zote zimehifadhiwa.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition">
              Sera ya Faragha (Privacy Policy)
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition">
              Masharti ya Huduma (Terms)
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
