import React from 'react';
import {
  AlertTriangle,
  Cpu,
  Droplets,
  Info,
  SlidersHorizontal,
  Wifi,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';

export default function SoilMonitoringPage() {
  const { soilMoisture, soilStatus, updateSoilMoisture, t } = useAgri();

  const statusConfig = {
    dry: {
      label: t.dashboard.statusDry,
      rec: t.dashboard.recDry,
      badge: 'bg-amber-100 text-amber-950 border-amber-300',
      bar: 'from-amber-500 to-orange-500',
      ring: 'text-amber-700',
    },
    moderate: {
      label: t.dashboard.statusModerate,
      rec: t.dashboard.recModerate,
      badge: 'bg-green-100 text-green-950 border-green-300',
      bar: 'from-green-600 to-emerald-500',
      ring: 'text-green-700',
    },
    wet: {
      label: t.dashboard.statusWet,
      rec: t.dashboard.recWet,
      badge: 'bg-sky-100 text-sky-950 border-sky-300',
      bar: 'from-sky-600 to-cyan-500',
      ring: 'text-sky-700',
    },
  }[soilStatus];

  const samplePayload = JSON.stringify(
    {
      device: 'ESP32_SOIL_NODE_01',
      moisture_percent: soilMoisture,
      status: soilStatus.toUpperCase(),
      mode: 'PROTOTYPE_SIMULATION',
    },
    null,
    2
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="flex items-center gap-3 text-2xl font-extrabold text-green-950 sm:text-3xl">
          <Droplets className="h-8 w-8 text-green-700" />
          <span>{t.soil.title}</span>
        </h1>
        <p className="mt-1 text-base text-slate-600">{t.soil.subtitle}</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Live Reading + Progress Bar */}
        <div className="space-y-6 rounded-3xl border border-green-100 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.soil.currentReading}
              </p>
              <div className="mt-1 flex items-baseline gap-3">
                <span className={`text-5xl font-extrabold ${statusConfig.ring}`}>
                  {soilMoisture}%
                </span>
                <span
                  className={`rounded-full border px-4 py-1 text-sm font-extrabold ${statusConfig.badge}`}
                >
                  {statusConfig.label}
                </span>
              </div>
            </div>
          </div>

          {/* Visual Moisture Progress Bar */}
          <div>
            <div className="mb-2 flex justify-between text-xs font-bold text-slate-500">
              <span>0% ({t.dashboard.statusDry})</span>
              <span>50% ({t.dashboard.statusModerate})</span>
              <span>100% ({t.dashboard.statusWet})</span>
            </div>
            <div className="h-6 w-full overflow-hidden rounded-full bg-slate-100 p-1 ring-1 ring-slate-200">
              <div
                className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${statusConfig.bar}`}
                style={{ width: `${Math.max(4, soilMoisture)}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] font-semibold text-slate-400">
              <span>0–30%</span>
              <span>31–70%</span>
              <span>71–100%</span>
            </div>
          </div>

          {/* Watering Recommendation */}
          <div className="rounded-2xl border border-green-200 bg-green-50/70 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-green-800">
              {t.soil.recommendationLabel}
            </p>
            <p className="mt-1.5 text-base font-bold text-green-950">{statusConfig.rec}</p>
          </div>

          {/* Prototype Demonstration Slider */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-green-700" />
              <h2 className="text-base font-extrabold text-green-950">{t.soil.sliderTitle}</h2>
            </div>
            <p className="mt-1 text-sm text-slate-600">{t.soil.sliderDesc}</p>

            <input
              type="range"
              min={0}
              max={100}
              value={soilMoisture}
              onChange={(e) => updateSoilMoisture(Number(e.target.value))}
              aria-label={t.soil.sliderTitle}
              className="mt-4 h-3 w-full cursor-pointer accent-green-700"
            />

            {/* Quick Demonstration Presets */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => updateSoilMoisture(15)}
                className="cursor-pointer rounded-xl border border-amber-300 bg-amber-50 py-3 text-xs font-extrabold text-amber-900 hover:bg-amber-100 transition sm:text-sm"
              >
                {t.soil.presetDry}
              </button>
              <button
                type="button"
                onClick={() => updateSoilMoisture(45)}
                className="cursor-pointer rounded-xl border border-green-300 bg-green-50 py-3 text-xs font-extrabold text-green-900 hover:bg-green-100 transition sm:text-sm"
              >
                {t.soil.presetModerate}
              </button>
              <button
                type="button"
                onClick={() => updateSoilMoisture(85)}
                className="cursor-pointer rounded-xl border border-sky-300 bg-sky-50 py-3 text-xs font-extrabold text-sky-900 hover:bg-sky-100 transition sm:text-sm"
              >
                {t.soil.presetWet}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Threshold Notice & Arduino/ESP32 Readiness */}
        <div className="space-y-6 lg:col-span-5">
          {/* Threshold Disclaimer */}
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-xs">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
              <div>
                <h2 className="text-base font-extrabold text-amber-950">
                  {t.soil.thresholdTitle}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-amber-900">
                  {t.soil.thresholdDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Hardware Readiness (Arduino / ESP32) */}
          <div className="rounded-3xl border border-green-200 bg-green-950 p-6 text-white shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-6 w-6 text-green-400" />
                <h2 className="text-lg font-bold">{t.soil.hardwareTitle}</h2>
              </div>
              <Wifi className="h-5 w-5 text-green-400" />
            </div>

            <p className="mt-3 text-sm leading-relaxed text-green-100">{t.soil.hardwareDesc}</p>

            <div className="mt-4 rounded-2xl bg-green-900/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-green-300">
                {t.soil.sensorStatusLabel}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm font-bold text-white">
                <Info className="h-4 w-4 text-green-300" />
                <span>{t.soil.sensorStatusValue}</span>
              </p>
            </div>

            <div className="mt-4">
              <p className="mb-1.5 text-xs font-semibold text-green-300">
                {t.soil.samplePayloadLabel}
              </p>
              <pre className="overflow-x-auto rounded-2xl bg-black/40 p-3.5 font-mono text-xs text-green-200">
                {samplePayload}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
