import React, { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Droplets,
  Leaf,
  Search,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';
import { FARMING_TIPS } from '../data/mockData';

const CATEGORY_ICONS = {
  'crop-care': Sprout,
  'water-management': Droplets,
  'disease-prevention': ShieldAlert,
  'soil-health': Leaf,
  sustainable: BookOpen,
  seasonal: CalendarDays,
};

export default function FarmingTipsPage() {
  const { language, t } = useAgri();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [query, setQuery] = useState('');

  const categories = [
    { id: 'all', label: t.tips.allCategories },
    ...FARMING_TIPS.map((tip) => ({
      id: tip.category,
      label: language === 'hi' ? tip.catHi : tip.catEn,
    })),
  ];

  const filteredTips = FARMING_TIPS.filter((tip) => {
    const matchesCat = selectedCategory === 'all' || tip.category === selectedCategory;
    const text = [
      tip.catEn,
      tip.catHi,
      tip.titleEn,
      tip.titleHi,
      tip.summaryEn,
      tip.summaryHi,
      ...tip.stepsEn,
      ...tip.stepsHi,
    ]
      .join(' ')
      .toLowerCase();
    const matchesQuery = !query.trim() || text.includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="flex items-center gap-3 text-2xl font-extrabold text-green-950 sm:text-3xl">
          <BookOpen className="h-8 w-8 text-green-700" />
          <span>{t.tips.title}</span>
        </h1>
        <p className="mt-1 text-base text-slate-600">{t.tips.subtitle}</p>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.tips.searchPlaceholder}
            className="w-full rounded-2xl border border-green-200 bg-white py-3 pl-12 pr-4 text-sm font-medium focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-green-900 text-white shadow-xs'
                    : 'border border-green-200 bg-white text-green-900 hover:bg-green-50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tips Grid */}
      {filteredTips.length === 0 ? (
        <div className="rounded-3xl border border-green-100 bg-white p-10 text-center text-slate-500">
          {t.tips.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTips.map((tip) => {
            const Icon = CATEGORY_ICONS[tip.category] || Sprout;
            const steps = language === 'hi' ? tip.stepsHi : tip.stepsEn;
            return (
              <article
                key={tip.id}
                className="flex flex-col rounded-3xl border border-green-100 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-900">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{language === 'hi' ? tip.catHi : tip.catEn}</span>
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-extrabold text-green-950">
                  {language === 'hi' ? tip.titleHi : tip.titleEn}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {language === 'hi' ? tip.summaryHi : tip.summaryEn}
                </p>

                <ul className="mt-4 space-y-2 border-t border-green-50 pt-4">
                  {steps.map((step) => (
                    <li key={step} className="flex items-start gap-2 text-xs font-semibold text-green-950 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
