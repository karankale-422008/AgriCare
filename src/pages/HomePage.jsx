import React from 'react';
import {
  ArrowRight,
  BellRing,
  BookOpen,
  Droplets,
  Leaf,
  ScanSearch,
  Sprout,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';
import Logo from '../components/Logo';

export default function HomePage() {
  const { navigateTo, t } = useAgri();

  const featureCards = [
    {
      icon: ScanSearch,
      title: t.home.feature1Title,
      desc: t.home.feature1Desc,
      page: 'disease',
      accent: 'bg-emerald-100 text-emerald-800',
    },
    {
      icon: Droplets,
      title: t.home.feature2Title,
      desc: t.home.feature2Desc,
      page: 'soil',
      accent: 'bg-green-100 text-green-800',
    },
    {
      icon: BellRing,
      title: t.home.feature3Title,
      desc: t.home.feature3Desc,
      page: 'irrigation',
      accent: 'bg-lime-100 text-green-900',
    },
    {
      icon: BookOpen,
      title: t.home.feature4Title,
      desc: t.home.feature4Desc,
      page: 'tips',
      accent: 'bg-teal-100 text-teal-900',
    },
  ];

  const scrollToFeatures = () => {
    const el = document.getElementById('agricare-features');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-green-950 text-white">
        <img
          src="/images/hero-farm.jpg"
          alt="Lush green sustainable farm"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/92 via-green-950/75 to-green-900/45" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
              <Logo light showTagline tagline={t.brand.shortTagline} />
            </div>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-400/20 px-3.5 py-1 text-xs font-semibold text-green-200 ring-1 ring-green-300/30">
              <Sprout className="h-3.5 w-3.5" />
              <span>{t.home.heroBadge}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-tight">
              {t.home.welcomeTitle}
            </h1>

            <p className="mt-4 text-base font-medium text-green-200 sm:text-lg">
              {t.brand.mainTagline}
            </p>

            <p className="mt-4 text-base leading-relaxed text-green-50/90 sm:text-lg">
              {t.home.heroDesc}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigateTo('dashboard')}
                className="cursor-pointer inline-flex items-center gap-2 rounded-2xl bg-green-500 px-7 py-4 text-base font-bold text-green-950 shadow-lg shadow-green-950/30 hover:bg-green-400 transition"
              >
                <span>{t.home.getStarted}</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={scrollToFeatures}
                className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border-2 border-white/40 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-xs hover:bg-white/20 transition"
              >
                <Leaf className="h-5 w-5 text-green-300" />
                <span>{t.home.exploreFeatures}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Four Feature Cards */}
      <section id="agricare-features" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold text-green-950 sm:text-3xl">
            {t.home.featuresHeading}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.home.featuresSubheading}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => navigateTo(card.page)}
                className="cursor-pointer group flex flex-col items-start rounded-3xl border border-green-100 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.accent} transition group-hover:scale-105`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-green-950">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-green-700 group-hover:text-green-900">
                  <span>{t.home.getStarted}</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Three Simple Steps */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-8 shadow-sm sm:p-12">
          <h2 className="text-center text-2xl font-extrabold text-green-950 sm:text-3xl">
            {t.home.howItWorksTitle}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { title: t.home.step1Title, desc: t.home.step1Desc, icon: Droplets },
              { title: t.home.step2Title, desc: t.home.step2Desc, icon: ScanSearch },
              { title: t.home.step3Title, desc: t.home.step3Desc, icon: Sprout },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-green-100 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-green-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-green-900 px-8 py-10 text-white shadow-lg md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold sm:text-3xl">{t.home.ctaTitle}</h2>
            <p className="mt-2 text-sm text-green-100 sm:text-base">{t.home.ctaDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="cursor-pointer rounded-2xl bg-white px-6 py-4 text-base font-bold text-green-950 shadow hover:bg-green-50 transition"
            >
              {t.home.ctaButton}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('soil')}
              className="cursor-pointer rounded-2xl border border-green-400/50 bg-green-800 px-6 py-4 text-base font-bold text-white hover:bg-green-700 transition"
            >
              {t.home.quickCheckSoil}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
