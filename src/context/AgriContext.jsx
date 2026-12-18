import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { translations } from '../i18n/translations';
import {
  INITIAL_ALERTS,
  INITIAL_FARMER,
  INITIAL_IRRIGATION_HISTORY,
  INITIAL_SCANS,
  SAMPLE_CROPS,
} from '../data/mockData';

const AgriContext = createContext(null);

export function getSoilStatusFromMoisture(moisture) {
  if (moisture <= 30) return 'dry';
  if (moisture <= 70) return 'moderate';
  return 'wet';
}

export function AgriProvider({ children }) {
  const [activePage, setActivePage] = useState('home');
  const [language, setLanguage] = useState('en');
  const [farmer, setFarmer] = useState(INITIAL_FARMER);
  const [selectedCropId, setSelectedCropId] = useState(SAMPLE_CROPS[0].id);

  // Shared Soil Moisture & Smart Irrigation state
  const [soilMoisture, setSoilMoistureState] = useState(45);
  const [isIrrigating, setIsIrrigating] = useState(false);
  const [irrigationSeconds, setIrrigationSeconds] = useState(0);
  const [irrigationHistory, setIrrigationHistory] = useState(INITIAL_IRRIGATION_HISTORY);

  // Disease scans & Notifications
  const [recentScans, setRecentScans] = useState(INITIAL_SCANS);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);

  // Auth modal & Toast feedback
  const [authModalMode, setAuthModalMode] = useState(null); // 'login' | 'signup' | null
  const [toast, setToast] = useState(null);

  const lastThresholdRef = useRef('moderate');
  const irrigationStartMoistureRef = useRef(45);
  const irrigationSecondsRef = useRef(0);

  const t = translations[language] || translations.en;
  const soilStatus = getSoilStatusFromMoisture(soilMoisture);

  const showToast = (message, tone = 'success') => {
    setToast({ id: Date.now(), message, tone });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const addAlert = (alert) => {
    setAlerts((prev) => [
      {
        id: `alert-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        read: false,
        timeEn: 'Just now',
        timeHi: 'अभी',
        ...alert,
      },
      ...prev,
    ]);
  };

  const updateSoilMoisture = (nextValue, { emitAlert = true } = {}) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextValue)));
    setSoilMoistureState(clamped);

    const nextStatus = getSoilStatusFromMoisture(clamped);
    if (emitAlert && nextStatus !== lastThresholdRef.current) {
      lastThresholdRef.current = nextStatus;
      if (nextStatus === 'dry') {
        addAlert({
          type: 'warning',
          titleEn: 'Soil moisture is low. Please check your field.',
          titleHi: 'मिट्टी की नमी कम है। कृपया अपने खेत की जांच करें।',
          descEn: `Soil moisture dropped to ${clamped}% (Dry threshold). Demo watering may be needed.`,
          descHi: `मिट्टी की नमी ${clamped}% (सूखी स्थिति) पर आ गई है। सिंचाई की आवश्यकता हो सकती है।`,
        });
      } else if (nextStatus === 'moderate') {
        addAlert({
          type: 'info',
          titleEn: 'Your soil moisture is moderate.',
          titleHi: 'आपकी मिट्टी की नमी मध्यम है।',
          descEn: `Soil moisture is now ${clamped}% — balanced demonstration range.`,
          descHi: `मिट्टी की नमी अब ${clamped}% है — संतुलित डेमो स्तर।`,
        });
      } else {
        addAlert({
          type: 'danger',
          titleEn: 'Soil moisture is high. Check drainage.',
          titleHi: 'मिट्टी की नमी अधिक है। जल निकासी की जांच करें।',
          descEn: `Soil moisture reached ${clamped}% (Wet threshold). Pause watering and inspect drainage.`,
          descHi: `मिट्टी की नमी ${clamped}% (गीली स्थिति) पर पहुंच गई है। सिंचाई रोकें और जल निकासी जांचें।`,
        });
      }
    }
  };

  // Demo JS irrigation simulation loop
  useEffect(() => {
    if (!isIrrigating) return;
    const interval = setInterval(() => {
      setIrrigationSeconds((prev) => {
        const next = prev + 1;
        irrigationSecondsRef.current = next;
        return next;
      });
      setSoilMoistureState((prev) => {
        const next = Math.min(95, prev + 2);
        const nextStatus = getSoilStatusFromMoisture(next);
        if (nextStatus !== lastThresholdRef.current) {
          lastThresholdRef.current = nextStatus;
          if (nextStatus === 'wet') {
            addAlert({
              type: 'danger',
              titleEn: 'Soil moisture is high. Check drainage.',
              titleHi: 'मिट्टी की नमी अधिक है। जल निकासी की जांच करें।',
              descEn: `Demo watering raised moisture to ${next}%. Consider stopping demo irrigation.`,
              descHi: `डेमो सिंचाई से नमी ${next}% हो गई है। डेमो सिंचाई रोकने पर विचार करें।`,
            });
          }
        }
        return next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isIrrigating]);

  const startIrrigation = () => {
    if (isIrrigating) return;
    irrigationStartMoistureRef.current = soilMoisture;
    irrigationSecondsRef.current = 0;
    setIrrigationSeconds(0);
    setIsIrrigating(true);
    showToast(t.irrigation.startedMsg, 'success');
    addAlert({
      type: 'info',
      titleEn: 'Demo irrigation started.',
      titleHi: 'डेमो सिंचाई शुरू हुई।',
      descEn: `Simulated watering began at ${soilMoisture}% soil moisture (prototype only).`,
      descHi: `${soilMoisture}% मिट्टी की नमी पर सिमुलेशन सिंचाई शुरू हुई (केवल प्रोटोटाइप)।`,
    });
  };

  const stopIrrigation = () => {
    if (!isIrrigating) return;
    setIsIrrigating(false);
    const secs = Math.max(1, irrigationSecondsRef.current);
    const estLiters = secs * 4;
    const activeCropObj = SAMPLE_CROPS.find((c) => c.id === selectedCropId) || SAMPLE_CROPS[0];

    setIrrigationHistory((prev) => [
      {
        id: `irr-${Date.now()}`,
        dateEn: 'Just now (Demo)',
        dateHi: 'अभी (डेमो)',
        plotEn: activeCropObj.en,
        plotHi: activeCropObj.hi,
        durationEn: `${secs} sec (Demo)`,
        durationHi: `${secs} सेकंड (डेमो)`,
        amountEn: `~${estLiters} L (Sim)`,
        amountHi: `~${estLiters} ली. (डेमो)`,
        modeEn: 'JS Prototype',
        modeHi: 'JS डेमो',
      },
      ...prev,
    ]);

    showToast(t.irrigation.stoppedMsg, 'info');
    addAlert({
      type: 'info',
      titleEn: 'Demo irrigation stopped.',
      titleHi: 'डेमो सिंचाई बंद हुई।',
      descEn: `Simulated session lasted ${secs}s. Current soil moisture is ${soilMoisture}%.`,
      descHi: `डेमो सिंचाई ${secs} सेकंड चली। वर्तमान नमी ${soilMoisture}% है।`,
    });
  };

  const addDemoScan = (scan) => {
    setRecentScans((prev) => [scan, ...prev]);
    addAlert({
      type: scan.severity === 'warning' ? 'warning' : 'info',
      titleEn: `Leaf check logged: ${scan.statusEn}`,
      titleHi: `पत्ती जांच दर्ज: ${scan.statusHi}`,
      descEn: 'Recorded in your Farmer Dashboard as a sample demonstration scan.',
      descHi: 'सैंपल डेमो जांच के रूप में आपके किसान डैशबोर्ड में सहेजा गया।',
    });
  };

  const markAlertRead = (id) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  const markAllAlertsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const dismissAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const signInFarmer = (profile) => {
    setFarmer((prev) => ({
      ...prev,
      ...profile,
      isSignedIn: true,
    }));
    setAuthModalMode(null);
    showToast(
      language === 'hi'
        ? `स्वागत है, ${profile.name || prev.name}!`
        : `Welcome, ${profile.name || prev.name}!`,
      'success'
    );
  };

  const signOutFarmer = () => {
    setFarmer((prev) => ({ ...prev, isSignedIn: false }));
    showToast(language === 'hi' ? 'सफलतापूर्वक लॉग आउट हुए।' : 'Signed out of demo session.', 'info');
  };

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  const unreadCount = alerts.filter((a) => !a.read).length;

  return (
    <AgriContext.Provider
      value={{
        activePage,
        navigateTo,
        language,
        setLanguage,
        t,
        farmer,
        signInFarmer,
        signOutFarmer,
        selectedCropId,
        setSelectedCropId,
        soilMoisture,
        soilStatus,
        updateSoilMoisture,
        isIrrigating,
        irrigationSeconds,
        startIrrigation,
        stopIrrigation,
        irrigationHistory,
        recentScans,
        addDemoScan,
        alerts,
        unreadCount,
        markAlertRead,
        markAllAlertsRead,
        dismissAlert,
        authModalMode,
        setAuthModalMode,
        toast,
        showToast,
      }}
    >
      {children}
    </AgriContext.Provider>
  );
}

export function useAgri() {
  const ctx = useContext(AgriContext);
  if (!ctx) throw new Error('useAgri must be used inside AgriProvider');
  return ctx;
}
