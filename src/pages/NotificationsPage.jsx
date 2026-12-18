import React, { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  Info,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';

export default function NotificationsPage() {
  const { alerts, markAlertRead, markAllAlertsRead, dismissAlert, language, t } = useAgri();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'unread' ? alerts.filter((a) => !a.read) : alerts;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-extrabold text-green-950 sm:text-3xl">
            <Bell className="h-7 w-7 text-green-700" />
            <span>{t.notifications.title}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.notifications.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={markAllAlertsRead}
          className="cursor-pointer inline-flex items-center gap-2 self-start rounded-xl bg-green-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-800 transition"
        >
          <CheckCheck className="h-4 w-4" />
          <span>{t.notifications.markAllRead}</span>
        </button>
      </div>

      {/* Live interactive hint */}
      <div className="flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-900">
        <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
        <p className="font-medium">{t.notifications.liveTip}</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition ${
            filter === 'all'
              ? 'bg-green-900 text-white'
              : 'border border-green-200 bg-white text-slate-700 hover:bg-green-50'
          }`}
        >
          {t.notifications.allFilter} ({alerts.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter('unread')}
          className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition ${
            filter === 'unread'
              ? 'bg-green-900 text-white'
              : 'border border-green-200 bg-white text-slate-700 hover:bg-green-50'
          }`}
        >
          {t.notifications.unreadFilter} ({alerts.filter((a) => !a.read).length})
        </button>
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-green-100 bg-white p-10 text-center text-slate-500">
            {t.notifications.empty}
          </div>
        ) : (
          filtered.map((alert) => {
            const isWarn = alert.type === 'warning' || alert.type === 'danger';
            return (
              <div
                key={alert.id}
                className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 shadow-xs transition sm:flex-row sm:items-center ${
                  alert.read
                    ? 'border-slate-200 bg-white'
                    : isWarn
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-green-300 bg-green-50/70'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  {isWarn ? (
                    <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
                  ) : (
                    <Info className="mt-0.5 h-6 w-6 shrink-0 text-green-700" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {language === 'hi' ? alert.titleHi : alert.titleEn}
                      </h3>
                      {!alert.read && (
                        <span className="rounded-full bg-green-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          New
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      {language === 'hi' ? alert.descHi : alert.descEn}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-400">
                      {language === 'hi' ? alert.timeHi : alert.timeEn}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                  {!alert.read && (
                    <button
                      type="button"
                      onClick={() => markAlertRead(alert.id)}
                      className="cursor-pointer whitespace-nowrap rounded-xl border border-green-200 bg-white px-3 py-1.5 text-xs font-bold text-green-800 hover:bg-green-100"
                    >
                      {t.notifications.markRead}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => dismissAlert(alert.id)}
                    className="cursor-pointer rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    title={t.notifications.dismiss}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
