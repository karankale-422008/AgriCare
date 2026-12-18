import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useAgri } from '../context/AgriContext';

export default function ToastBanner() {
  const { toast } = useAgri();
  if (!toast) return null;

  const isSuccess = toast.tone === 'success';

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-bounce-once">
      <div
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl ${
          isSuccess
            ? 'border-green-300 bg-green-900 text-white'
            : 'border-emerald-200 bg-white text-green-950'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-300" />
        ) : (
          <Info className="h-5 w-5 shrink-0 text-green-700" />
        )}
        <p className="text-sm font-semibold">{toast.message}</p>
      </div>
    </div>
  );
}
