import React from 'react';
import { Sprout } from 'lucide-react';
import { useAgri } from '../context/AgriContext';
import Logo from './Logo';

export default function Footer() {
  const { navigateTo, t, setLanguage } = useAgri();

  return (
    <footer className="border-t border-green-900/10 bg-green-950 text-green-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Logo light showTagline tagline={t.brand.shortTagline} />
            <p className="mt-4 text-sm leading-relaxed text-green-200/90">{t.footer.desc}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-green-900/80 px-3 py-1 text-xs font-semibold text-green-300">
              <Sprout className="h-3.5 w-3.5" />
              {t.brand.mainTagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-green-300">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { id: 'home', label: t.nav.home },
                { id: 'dashboard', label: t.nav.dashboard },
                { id: 'tips', label: t.nav.tips },
                { id: 'about', label: t.nav.about },
                { id: 'contact', label: t.nav.contact },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(link.id)}
                    className="cursor-pointer text-green-100/85 hover:text-white transition"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Tools */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-green-300">
              {t.footer.features}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { id: 'disease', label: t.nav.disease },
                { id: 'soil', label: t.nav.soil },
                { id: 'irrigation', label: t.nav.irrigation },
                { id: 'notifications', label: t.nav.notifications },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(link.id)}
                    className="cursor-pointer text-green-100/85 hover:text-white transition"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Language Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-green-300">
              {t.footer.languages}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className="cursor-pointer rounded-lg bg-green-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-800 transition"
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className="cursor-pointer rounded-lg bg-green-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-800 transition"
              >
                हिन्दी (Hindi)
              </button>
              <span className="rounded-lg border border-green-800 px-3 py-1.5 text-xs text-green-300">
                मराठी (Ready)
              </span>
            </div>
            <p className="mt-3 text-xs text-green-200/75">{t.nav.marathiReadyNote}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-green-900 pt-6 text-center text-xs text-green-300/85">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
