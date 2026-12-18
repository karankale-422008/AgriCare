import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Droplets,
  Info,
  MapPin,
  ScanSearch,
  Sprout,
  Sun,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';
import {
  SAMPLE_CROPS,
  WEEKLY_MOISTURE_TREND,
  WEEKLY_WATER_SAVINGS,
} from '../data/mockData';

export default function DashboardPage() {
  const {
    farmer,
    language,
    t,
    soilMoisture,
    soilStatus,
    selectedCropId,
    setSelectedCropId,
    recentScans,
    alerts,
    markAlertRead,
    navigateTo,
    isIrrigating,
  } = useAgri();

  const [hoveredDayIdx, setHoveredDayIdx] = useState(null);

  const activeCrop = SAMPLE_CROPS.find((c) => c.id === selectedCropId) || SAMPLE_CROPS[0];

  const statusMeta = {
    dry: {
      label: t.dashboard.statusDry,
      rec: t.dashboard.recDry,
      badge: 'bg-amber-100 text-amber-900 border-amber-200',
      bar: 'bg-amber-500',
    },
    moderate: {
      label: t.dashboard.statusModerate,
      rec: t.dashboard.recModerate,
      badge: 'bg-green-100 text-green-900 border-green-200',
      bar: 'bg-green-600',
    },
    wet: {
      label: t.dashboard.statusWet,
      rec: t.dashboard.recWet,
      badge: 'bg-sky-100 text-sky-900 border-sky-200',
      bar: 'bg-sky-600',
    },
  }[soilStatus];

  const topAlerts = alerts.slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-green-100 bg-gradient-to-r from-green-900 to-green-800 p-6 text-white shadow-md sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-sm font-semibold text-green-200">
            {t.dashboard.welcomeFarmer}{' '}
            <span className="text-white underline decoration-green-400/60 underline-offset-4">
              {farmer.name}
            </span>
          </p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{t.dashboard.title}</h1>
          <p className="mt-1 text-sm text-green-100">{t.dashboard.subtitle}</p>
        </div>

        {/* Crop Switcher */}
        <div className="flex flex-col gap-1.5 sm:items-end">
          <span className="text-xs font-semibold uppercase tracking-wider text-green-200">
            {t.dashboard.activeCrop}
          </span>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_CROPS.map((crop) => {
              const selected = crop.id === selectedCropId;
              return (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => setSelectedCropId(crop.id)}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    selected
                      ? 'bg-white text-green-950 shadow'
                      : 'bg-green-950/50 text-green-100 hover:bg-green-950/80'
                  }`}
                >
                  {language === 'hi' ? crop.hi : crop.en}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Farm Overview */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.dashboard.farmOverview}
            </span>
            <MapPin className="h-5 w-5 text-green-700" />
          </div>
          <p className="mt-3 text-lg font-extrabold text-green-950">{farmer.village}</p>
          <div className="mt-3 space-y-1 text-sm text-slate-600">
            <p>
              <span className="font-semibold text-slate-800">{t.dashboard.farmAreaLabel}:</span>{' '}
              {farmer.farmArea}
            </p>
            <p>
              <span className="font-semibold text-slate-800">{t.dashboard.seasonLabel}:</span>{' '}
              {farmer.season}
            </p>
          </div>
        </div>

        {/* Crop Card */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.dashboard.activeCrop}
            </span>
            <Sprout className="h-5 w-5 text-green-700" />
          </div>
          <p className="mt-3 text-xl font-extrabold text-green-950">
            {language === 'hi' ? activeCrop.hi : activeCrop.en}
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
            <Sun className="h-3.5 w-3.5" />
            Target: {activeCrop.targetMoisture}
          </p>
        </div>

        {/* Soil Moisture & Status */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.dashboard.soilMoistureLabel}
            </span>
            <Droplets className="h-5 w-5 text-green-700" />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-green-950">{soilMoisture}%</span>
            <span className={`rounded-full border px-3 py-0.5 text-xs font-bold ${statusMeta.badge}`}>
              {statusMeta.label}
            </span>
          </div>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${statusMeta.bar}`}
              style={{ width: `${soilMoisture}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => navigateTo('soil')}
            className="cursor-pointer mt-3 inline-flex items-center gap-1 text-xs font-bold text-green-700 hover:text-green-900"
          >
            <span>{t.dashboard.openSoilMonitor}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Watering Recommendation */}
        <div className="rounded-3xl border border-green-100 bg-green-50/70 p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-green-800">
              {t.dashboard.wateringRecLabel}
            </span>
            {isIrrigating && (
              <span className="rounded-full bg-green-700 px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                DEMO ON
              </span>
            )}
          </div>
          <p className="mt-3 text-sm font-semibold leading-relaxed text-green-950">
            {statusMeta.rec}
          </p>
          <button
            type="button"
            onClick={() => navigateTo('irrigation')}
            className="cursor-pointer mt-4 inline-flex items-center gap-1.5 rounded-xl bg-green-900 px-4 py-2 text-xs font-bold text-white hover:bg-green-800 transition"
          >
            <span>{t.dashboard.openIrrigation}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 7-Day Moisture Trend */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-green-950">{t.dashboard.moistureTrendTitle}</h2>
            {hoveredDayIdx !== null && (
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-900">
                {language === 'hi'
                  ? WEEKLY_MOISTURE_TREND[hoveredDayIdx].dayHi
                  : WEEKLY_MOISTURE_TREND[hoveredDayIdx].dayEn}
                : {WEEKLY_MOISTURE_TREND[hoveredDayIdx].value}%
              </span>
            )}
          </div>

          <div className="mt-6 flex h-44 items-end justify-between gap-2 sm:gap-4">
            {WEEKLY_MOISTURE_TREND.map((item, idx) => (
              <div
                key={item.dayEn}
                onMouseEnter={() => setHoveredDayIdx(idx)}
                onMouseLeave={() => setHoveredDayIdx(null)}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <span className="text-xs font-bold text-green-800">{item.value}%</span>
                <div className="flex h-32 w-full items-end rounded-xl bg-green-50 p-1">
                  <div
                    className={`w-full rounded-lg transition-all duration-300 ${
                      item.value <= 35
                        ? 'bg-amber-400'
                        : 'bg-gradient-to-t from-green-800 to-green-500'
                    }`}
                    style={{ height: `${item.value}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  {language === 'hi' ? item.dayHi : item.dayEn}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Water Saved */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-green-950">{t.dashboard.waterUsageTitle}</h2>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              1,080 L
            </span>
          </div>

          <div className="mt-6 flex h-44 items-end justify-between gap-2 sm:gap-4">
            {WEEKLY_WATER_SAVINGS.map((item) => {
              const pct = Math.round((item.liters / 220) * 100);
              return (
                <div key={item.dayEn} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-bold text-emerald-800">{item.liters}L</span>
                  <div className="flex h-32 w-full items-end rounded-xl bg-emerald-50/70 p-1">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-emerald-700 to-emerald-400 transition-all duration-300"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {language === 'hi' ? item.dayHi : item.dayEn}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Scans & Alerts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Crop Scans */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-green-950">{t.dashboard.recentScansTitle}</h2>
            <button
              type="button"
              onClick={() => navigateTo('disease')}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-green-100 px-3.5 py-2 text-xs font-bold text-green-900 hover:bg-green-200 transition"
            >
              <ScanSearch className="h-4 w-4" />
              <span>{t.dashboard.newScanBtn}</span>
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {recentScans.slice(0, 4).map((scan) => (
              <div
                key={scan.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
              >
                <img
                  src={scan.image}
                  alt={language === 'hi' ? scan.cropHi : scan.cropEn}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-green-200"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-green-950">
                    {language === 'hi' ? scan.cropHi : scan.cropEn}
                  </p>
                  <p className="truncate text-sm text-slate-600">
                    {language === 'hi' ? scan.statusHi : scan.statusEn}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {language === 'hi' ? scan.dateHi : scan.dateEn}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                    scan.severity === 'warning'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-green-100 text-green-800'
                  }`}
                >
                  {scan.severity === 'warning' ? 'Demo Check' : 'Healthy Demo'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications & Alerts */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-green-950">
              <Bell className="h-5 w-5 text-green-700" />
              <span>{t.dashboard.alertsTitle}</span>
            </h2>
            <button
              type="button"
              onClick={() => navigateTo('notifications')}
              className="cursor-pointer text-xs font-bold text-green-700 hover:text-green-900"
            >
              {t.dashboard.viewAllAlerts} →
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {topAlerts.length === 0 ? (
              <p className="rounded-2xl bg-green-50 p-4 text-sm text-green-800">
                {t.dashboard.noAlerts}
              </p>
            ) : (
              topAlerts.map((alert) => {
                const isWarn = alert.type === 'warning' || alert.type === 'danger';
                return (
                  <div
                    key={alert.id}
                    onClick={() => markAlertRead(alert.id)}
                    className={`cursor-pointer flex items-start gap-3 rounded-2xl border p-3.5 transition ${
                      alert.read
                        ? 'border-slate-100 bg-slate-50/50 opacity-80'
                        : isWarn
                        ? 'border-amber-200 bg-amber-50/70'
                        : 'border-green-200 bg-green-50/70'
                    }`}
                  >
                    {isWarn ? (
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    ) : alert.read ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                    ) : (
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900">
                          {language === 'hi' ? alert.titleHi : alert.titleEn}
                        </p>
                        {!alert.read && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-green-600" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {language === 'hi' ? alert.descHi : alert.descEn}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-slate-400">
                        {language === 'hi' ? alert.timeHi : alert.timeEn}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
