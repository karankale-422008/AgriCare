import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Droplets,
  History,
  Play,
  Sprout,
  Square,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';

export default function SmartIrrigationPage() {
  const {
    soilMoisture,
    soilStatus,
    isIrrigating,
    irrigationSeconds,
    startIrrigation,
    stopIrrigation,
    irrigationHistory,
    language,
    t,
  } = useAgri();

  const statusText = {
    dry: t.dashboard.statusDry,
    moderate: t.dashboard.statusModerate,
    wet: t.dashboard.statusWet,
  }[soilStatus];

  const tips = [t.irrigation.tip1, t.irrigation.tip2, t.irrigation.tip3, t.irrigation.tip4];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="flex items-center gap-3 text-2xl font-extrabold text-green-950 sm:text-3xl">
          <Droplets className="h-8 w-8 text-green-700" />
          <span>{t.irrigation.title}</span>
        </h1>
        <p className="mt-1 text-base text-slate-600">{t.irrigation.subtitle}</p>
      </div>

      {/* Hardware Simulation Transparency Notice */}
      <div className="flex items-start gap-3.5 rounded-3xl border border-amber-300 bg-amber-50 p-5 text-amber-950 shadow-xs">
        <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
        <div>
          <h2 className="text-base font-extrabold">{t.irrigation.hardwareWarningTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-amber-900">
            {t.irrigation.hardwareWarningDesc}
          </p>
        </div>
      </div>

      {/* Controls & Status Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 rounded-3xl border border-green-100 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Moisture */}
            <div className="rounded-2xl border border-green-100 bg-green-50/70 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-green-800">
                {t.irrigation.currentMoisture}
              </p>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="text-4xl font-extrabold text-green-950">{soilMoisture}%</span>
                <span className="rounded-full bg-white px-3 py-0.5 text-xs font-bold text-green-800 ring-1 ring-green-200">
                  {statusText}
                </span>
              </div>
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-green-600 transition-all duration-500"
                  style={{ width: `${soilMoisture}%` }}
                />
              </div>
            </div>

            {/* Irrigation Status */}
            <div
              className={`rounded-2xl border p-5 transition ${
                isIrrigating
                  ? 'border-emerald-300 bg-emerald-50 animate-pulse-water'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.irrigation.irrigationStatus}
              </p>
              <p
                className={`mt-2 text-xl font-extrabold ${
                  isIrrigating ? 'text-emerald-800' : 'text-slate-800'
                }`}
              >
                {isIrrigating ? t.irrigation.statusRunning : t.irrigation.statusIdle}
              </p>

              <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {t.irrigation.elapsedLabel}: {irrigationSeconds}s
                </span>
                <span>~{irrigationSeconds * 4} L</span>
              </div>
            </div>
          </div>

          {/* Live status banner message */}
          {isIrrigating ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-900 px-5 py-3.5 text-sm font-bold text-white">
              {t.irrigation.startedMsg}
            </div>
          ) : (
            irrigationHistory.some((h) => h.modeEn === 'JS Prototype') && (
              <div className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-3.5 text-sm font-bold text-slate-800">
                {t.irrigation.stoppedMsg}
              </div>
            )
          )}

          {/* Large Touch-Friendly Start / Stop Buttons */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              disabled={isIrrigating}
              onClick={startIrrigation}
              className={`flex items-center justify-center gap-2.5 rounded-2xl py-4 text-base font-extrabold shadow-md transition ${
                isIrrigating
                  ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                  : 'cursor-pointer bg-green-700 text-white hover:bg-green-800'
              }`}
            >
              <Play className="h-5 w-5 fill-current" />
              <span>{t.irrigation.startBtn}</span>
            </button>

            <button
              type="button"
              disabled={!isIrrigating}
              onClick={stopIrrigation}
              className={`flex items-center justify-center gap-2.5 rounded-2xl py-4 text-base font-extrabold shadow-md transition ${
                !isIrrigating
                  ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                  : 'cursor-pointer bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              <Square className="h-5 w-5 fill-current" />
              <span>{t.irrigation.stopBtn}</span>
            </button>
          </div>
        </div>

        {/* Water-Saving Recommendations */}
        <div className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-900 to-green-800 p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
          <div className="flex items-center gap-2.5">
            <Sprout className="h-6 w-6 text-green-300" />
            <h2 className="text-lg font-extrabold">{t.irrigation.tipsTitle}</h2>
          </div>
          <ul className="mt-5 space-y-3.5">
            {tips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5 text-sm leading-relaxed text-green-50"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-300" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Watering History Table */}
      <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex items-center gap-2.5">
          <History className="h-5 w-5 text-green-700" />
          <h2 className="text-lg font-extrabold text-green-950">{t.irrigation.historyTitle}</h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-green-100 text-xs font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 pr-4">{t.irrigation.dateCol}</th>
                <th className="py-3 pr-4">{t.irrigation.plotCol}</th>
                <th className="py-3 pr-4">{t.irrigation.durationCol}</th>
                <th className="py-3 pr-4">{t.irrigation.amountCol}</th>
                <th className="py-3">{t.irrigation.modeCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {irrigationHistory.map((row) => (
                <tr key={row.id} className="hover:bg-green-50/40">
                  <td className="py-3.5 pr-4 font-semibold text-slate-800">
                    {language === 'hi' ? row.dateHi : row.dateEn}
                  </td>
                  <td className="py-3.5 pr-4 text-slate-700">
                    {language === 'hi' ? row.plotHi : row.plotEn}
                  </td>
                  <td className="py-3.5 pr-4 text-slate-700">
                    {language === 'hi' ? row.durationHi : row.durationEn}
                  </td>
                  <td className="py-3.5 pr-4 font-semibold text-green-800">
                    {language === 'hi' ? row.amountHi : row.amountEn}
                  </td>
                  <td className="py-3.5">
                    <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-900">
                      {language === 'hi' ? row.modeHi : row.modeEn}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
