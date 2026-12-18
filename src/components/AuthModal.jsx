import React, { useState } from 'react';
import { Sprout, User, X } from 'lucide-react';
import { useAgri } from '../context/AgriContext';

export default function AuthModal() {
  const { authModalMode, setAuthModalMode, signInFarmer, t, farmer } = useAgri();
  const [name, setName] = useState(farmer.name || '');
  const [phone, setPhone] = useState('');
  const [village, setVillage] = useState(farmer.village || '');
  const [cropName, setCropName] = useState(farmer.cropName || '');
  const [password, setPassword] = useState('');

  if (!authModalMode) return null;

  const isSignup = authModalMode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    signInFarmer({
      name: name.trim() || 'Ramesh Patil',
      village: village.trim() || 'Nashik, Maharashtra',
      cropName: cropName.trim() || 'Tomato (Plot A)',
    });
  };

  const handleQuickDemo = () => {
    signInFarmer({
      name: 'Ramesh Patil',
      village: 'Nashik, Maharashtra',
      cropName: 'Tomato (Plot A)',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-green-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-green-100 bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={() => setAuthModalMode(null)}
          className="cursor-pointer absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-green-50 hover:text-green-900"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-100 text-green-800">
            <Sprout className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-green-950">
              {isSignup ? t.auth.signupTitle : t.auth.loginTitle}
            </h2>
            <p className="text-xs text-slate-500">{t.brand.shortTagline}</p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-2 rounded-2xl bg-green-50 p-1">
          <button
            type="button"
            onClick={() => setAuthModalMode('login')}
            className={`cursor-pointer rounded-xl py-2.5 text-sm font-semibold transition ${
              !isSignup ? 'bg-green-900 text-white shadow-xs' : 'text-green-900 hover:bg-green-100'
            }`}
          >
            {t.auth.loginTab}
          </button>
          <button
            type="button"
            onClick={() => setAuthModalMode('signup')}
            className={`cursor-pointer rounded-xl py-2.5 text-sm font-semibold transition ${
              isSignup ? 'bg-green-900 text-white shadow-xs' : 'text-green-900 hover:bg-green-100'
            }`}
          >
            {t.auth.signupTab}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              {t.auth.nameLabel}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.auth.namePlaceholder}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-base focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              {t.auth.phoneLabel}
            </label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.auth.phonePlaceholder}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-base focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
            />
          </div>

          {isSignup && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">
                  {t.auth.villageLabel}
                </label>
                <input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder={t.auth.villagePlaceholder}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">
                  {t.auth.cropLabel}
                </label>
                <input
                  type="text"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  placeholder={t.auth.cropPlaceholder}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              {t.auth.passwordLabel}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.auth.passwordPlaceholder}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-base focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
            />
          </div>

          <button
            type="submit"
            className="cursor-pointer w-full rounded-xl bg-green-800 py-3.5 text-base font-bold text-white shadow-md hover:bg-green-900 transition"
          >
            {isSignup ? t.auth.signupBtn : t.auth.loginBtn}
          </button>
        </form>

        <div className="mt-4 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={handleQuickDemo}
            className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl border border-green-200 bg-green-50 py-2.5 text-sm font-semibold text-green-900 hover:bg-green-100 transition"
          >
            <User className="h-4 w-4" />
            <span>{t.auth.quickDemoBtn}</span>
          </button>
          <p className="mt-2.5 text-center text-xs text-slate-500">{t.auth.demoNote}</p>
        </div>
      </div>
    </div>
  );
}
