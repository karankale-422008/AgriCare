import React, { useState } from 'react';
import {
  Bell,
  Globe,
  LogIn,
  LogOut,
  Menu,
  UserCheck,
  X,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';
import Logo from './Logo';

export default function Navbar() {
  const {
    activePage,
    navigateTo,
    language,
    setLanguage,
    t,
    farmer,
    signOutFarmer,
    unreadCount,
    setAuthModalMode,
    showToast,
  } = useAgri();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'dashboard', label: t.nav.dashboard },
    { id: 'disease', label: t.nav.disease },
    { id: 'soil', label: t.nav.soil },
    { id: 'irrigation', label: t.nav.irrigation },
    { id: 'tips', label: t.nav.tips },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNav = (id) => {
    navigateTo(id);
    setMobileOpen(false);
  };

  const handleSelectLanguage = (langObj) => {
    if (!langObj.available) {
      showToast(
        language === 'hi'
          ? 'मराठी भाषा सहायता जल्द जोड़ी जाएगी — संरचना तैयार है।'
          : 'Marathi support is structured and ready for the next regional update!',
        'info'
      );
      setLangMenuOpen(false);
      return;
    }
    setLanguage(langObj.code);
    setLangMenuOpen(false);
  };

  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  return (
    <header className="sticky top-0 z-40 border-b border-green-100 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer text-left focus:outline-none"
        >
          <Logo showTagline tagline={t.brand.shortTagline} />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-green-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-green-50 hover:text-green-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              className="cursor-pointer flex items-center gap-1.5 rounded-xl border border-green-200 bg-green-50/70 px-3 py-2 text-sm font-semibold text-green-900 hover:bg-green-100 transition"
              aria-label={t.nav.languageLabel}
            >
              <Globe className="h-4 w-4 text-green-700" />
              <span className="hidden sm:inline">{currentLang.nativeName}</span>
              <span className="sm:hidden uppercase text-xs">{currentLang.code}</span>
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-green-100 bg-white p-2 shadow-xl z-50">
                <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t.nav.languageLabel}
                </p>
                {SUPPORTED_LANGUAGES.map((langObj) => {
                  const selected = language === langObj.code;
                  return (
                    <button
                      key={langObj.code}
                      type="button"
                      onClick={() => handleSelectLanguage(langObj)}
                      className={`cursor-pointer flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        selected
                          ? 'bg-green-900 text-white font-semibold'
                          : langObj.available
                          ? 'text-slate-700 hover:bg-green-50 font-medium'
                          : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <span>
                        {langObj.nativeName}{' '}
                        <span className={selected ? 'text-green-200 text-xs' : 'text-slate-400 text-xs'}>
                          ({langObj.name})
                        </span>
                      </span>
                      {!langObj.available && (
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">
                          {language === 'hi' ? langObj.badgeHi : langObj.badgeEn}
                        </span>
                      )}
                    </button>
                  );
                })}
                <p className="mt-1 border-t border-slate-100 px-3 pt-2 pb-1 text-[11px] text-slate-500">
                  {t.nav.marathiReadyNote}
                </p>
              </div>
            )}
          </div>

          {/* Notifications Bell */}
          <button
            type="button"
            onClick={() => handleNav('notifications')}
            className={`cursor-pointer relative flex items-center justify-center rounded-xl border px-2.5 py-2 transition ${
              activePage === 'notifications'
                ? 'border-green-900 bg-green-900 text-white'
                : 'border-green-200 bg-white text-green-900 hover:bg-green-50'
            }`}
            aria-label={t.nav.notifications}
            title={t.nav.notifications}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-[11px] font-bold text-white shadow">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Login / Sign Up or Profile */}
          {farmer.isSignedIn ? (
            <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-green-200 bg-green-50 px-3 py-1.5">
              <UserCheck className="h-4 w-4 text-green-700" />
              <span className="text-sm font-semibold text-green-950 max-w-28 truncate">
                {farmer.name}
              </span>
              <button
                type="button"
                onClick={signOutFarmer}
                className="cursor-pointer ml-1 rounded-lg p-1 text-slate-500 hover:bg-white hover:text-red-600 transition"
                title={t.nav.logout}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalMode('login')}
              className="cursor-pointer hidden sm:flex items-center gap-1.5 rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-800 transition"
            >
              <LogIn className="h-4 w-4" />
              <span>{t.nav.loginSignup}</span>
            </button>
          )}

          {/* Mobile/Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="cursor-pointer xl:hidden flex items-center justify-center rounded-xl border border-green-200 bg-white p-2 text-green-900 hover:bg-green-50"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Tablet/Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-green-100 bg-white px-4 py-4 shadow-lg">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`cursor-pointer rounded-xl px-4 py-3 text-left text-base font-semibold transition ${
                    isActive
                      ? 'bg-green-900 text-white'
                      : 'bg-green-50/50 text-slate-800 hover:bg-green-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-green-100 pt-4">
            {farmer.isSignedIn ? (
              <div className="flex w-full items-center justify-between rounded-xl bg-green-50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-green-700" />
                  <span className="font-semibold text-green-950">{farmer.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    signOutFarmer();
                    setMobileOpen(false);
                  }}
                  className="cursor-pointer rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-red-600 shadow-xs"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAuthModalMode('login');
                }}
                className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-base font-semibold text-white hover:bg-green-800"
              >
                <LogIn className="h-5 w-5" />
                <span>{t.nav.loginSignup}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
