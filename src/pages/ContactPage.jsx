import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useAgri } from '../context/AgriContext';

export default function ContactPage() {
  const { t, farmer } = useAgri();

  const [name, setName] = useState(farmer.isSignedIn ? farmer.name : '');
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState(t.contact.topicOptions[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-2xl font-extrabold text-green-950 sm:text-3xl">{t.contact.title}</h1>
        <p className="mt-1 text-base text-slate-600">{t.contact.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form */}
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-green-950">
                {t.contact.successTitle}
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-600">{t.contact.successDesc}</p>
              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer mt-6 rounded-xl bg-green-800 px-6 py-3 text-sm font-bold text-white hover:bg-green-900 transition"
              >
                {t.contact.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-extrabold text-green-950">{t.contact.formTitle}</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    {t.contact.locationLabel}
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.contact.locationPlaceholder}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    {t.contact.contactLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={t.contact.contactPlaceholder}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    {t.contact.topicLabel}
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                  >
                    {t.contact.topicOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer inline-flex items-center gap-2 rounded-2xl bg-green-800 px-7 py-3.5 text-base font-bold text-white shadow-md hover:bg-green-900 transition"
              >
                <Send className="h-4 w-4" />
                <span>{t.contact.submitBtn}</span>
              </button>
            </form>
          )}
        </div>

        {/* Helpdesk Info */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl bg-green-900 p-6 text-white shadow-sm sm:p-8">
            <h2 className="text-lg font-extrabold">{t.contact.helplineTitle}</h2>

            <div className="mt-5 space-y-4 text-sm text-green-50">
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-green-300" />
                <span>{t.contact.helplinePhone}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-green-300" />
                <span>{t.contact.helplineEmail}</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-green-300" />
                <span>{t.contact.helplineHours}</span>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-green-300" />
                <span>Krishi Seva & Digital Farm Support (Prototype)</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-green-200 bg-green-50 p-6 text-sm leading-relaxed text-green-950">
            {t.contact.kvkNote}
          </div>
        </div>
      </div>
    </div>
  );
}
