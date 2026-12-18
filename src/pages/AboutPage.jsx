import React from 'react';
import { Eye, HeartHandshake, Leaf, Milestone, Sprout } from 'lucide-react';
import { useAgri } from '../context/AgriContext';

export default function AboutPage() {
  const { t, navigateTo } = useAgri();

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      {/* Intro Hero */}
      <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-green-100 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-green-900">
            <Sprout className="h-3.5 w-3.5" />
            <span>{t.about.missionBadge}</span>
          </span>
          <h1 className="text-3xl font-extrabold text-green-950 sm:text-4xl">
            {t.about.title}
          </h1>
          <p className="text-sm font-bold text-green-700">{t.brand.mainTagline}</p>
          <p className="text-base leading-relaxed text-slate-700">{t.about.descriptionP1}</p>
          <p className="text-base leading-relaxed text-slate-600">{t.about.descriptionP2}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="cursor-pointer rounded-xl bg-green-800 px-5 py-3 text-sm font-bold text-white hover:bg-green-900 transition"
            >
              {t.home.ctaButton}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="cursor-pointer rounded-xl border border-green-200 bg-green-50 px-5 py-3 text-sm font-bold text-green-900 hover:bg-green-100 transition"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <img
            src="/images/about-farming.jpg"
            alt="Smallholder farmer checking crop metrics in green field"
            className="h-80 w-full rounded-2xl object-cover shadow-md"
          />
        </div>
      </div>

      {/* Pillars */}
      <div>
        <h2 className="text-center text-2xl font-extrabold text-green-950">
          {t.about.pillarsTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { icon: HeartHandshake, title: t.about.pillar1Title, desc: t.about.pillar1Desc },
            { icon: Eye, title: t.about.pillar2Title, desc: t.about.pillar2Desc },
            { icon: Leaf, title: t.about.pillar3Title, desc: t.about.pillar3Desc },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-green-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Roadmap */}
      <div className="rounded-3xl bg-green-950 p-8 text-white shadow-md">
        <div className="flex items-center gap-2.5">
          <Milestone className="h-6 w-6 text-green-400" />
          <h2 className="text-xl font-extrabold">{t.about.roadmapTitle}</h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[t.about.roadmap1, t.about.roadmap2, t.about.roadmap3].map((step, i) => (
            <div key={step} className="rounded-2xl bg-green-900/70 p-5">
              <span className="inline-block rounded-full bg-green-500/20 px-3 py-0.5 text-xs font-bold text-green-300">
                Phase {i + 1}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-green-50">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
