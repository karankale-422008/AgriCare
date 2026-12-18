import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Cpu,
  FileImage,
  PhoneCall,
  ScanSearch,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { useAgri } from '../context/AgriContext';
import { SAMPLE_DISEASE_PROFILES } from '../data/mockData';

export default function DiseaseDetectionPage() {
  const { language, t, addDemoScan, navigateTo } = useAgri();
  const fileInputRef = useRef(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageName, setSelectedImageName] = useState('');
  const [sampleKind, setSampleKind] = useState('blight'); // 'blight' | 'healthy'
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result);
      setSelectedImageName(file.name);
      // Use blight sample profile when user tests upload in prototype mode, clearly labeled as sample demo
      setSampleKind(file.name.toLowerCase().includes('healthy') ? 'healthy' : 'blight');
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleChooseSample = (kind) => {
    const src =
      kind === 'healthy' ? '/images/sample-leaf-healthy.jpg' : '/images/sample-leaf-blight.jpg';
    setSelectedImage(src);
    setSelectedImageName(
      kind === 'healthy' ? 'sample-leaf-healthy.jpg' : 'sample-leaf-blight.jpg'
    );
    setSampleKind(kind);
    setResult(null);
  };

  const handleClear = () => {
    setSelectedImage(null);
    setSelectedImageName('');
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleScanCrop = () => {
    if (!selectedImage) return;
    setIsScanning(true);
    setResult(null);

    setTimeout(() => {
      const profile = SAMPLE_DISEASE_PROFILES[sampleKind] || SAMPLE_DISEASE_PROFILES.blight;
      setResult(profile);
      setIsScanning(false);

      addDemoScan({
        id: `scan-${Date.now()}`,
        cropEn: selectedImageName || 'Uploaded Leaf',
        cropHi: selectedImageName || 'अपलोड की गई पत्ती',
        statusEn: profile.statusEn,
        statusHi: profile.statusHi,
        severity: profile.severity,
        dateEn: 'Just now (Demo)',
        dateHi: 'अभी (डेमो)',
        image: selectedImage,
      });
    }, 900);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      {/* Header */}
      <div>
        <h1 className="flex items-center gap-3 text-2xl font-extrabold text-green-950 sm:text-3xl">
          <ScanSearch className="h-8 w-8 text-green-700" />
          <span>{t.disease.title}</span>
        </h1>
        <p className="mt-1 text-base text-slate-600">{t.disease.subtitle}</p>
      </div>

      {/* Mandatory Prototype Transparency Banner */}
      <div className="flex items-start gap-3.5 rounded-3xl border border-amber-300 bg-amber-50 p-5 text-amber-950 shadow-xs">
        <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
        <div>
          <h2 className="text-base font-extrabold">{t.disease.demoNoticeTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-amber-900">{t.disease.demoNoticeDesc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Upload & Preview */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-green-950">{t.disease.uploadTitle}</h2>
            <p className="mt-1 text-sm text-slate-500">{t.disease.uploadHint}</p>

            {/* Upload drop box */}
            <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-green-300 bg-green-50/50 p-6 text-center">
              {selectedImage ? (
                <div className="w-full space-y-3">
                  <img
                    src={selectedImage}
                    alt={t.disease.previewAlt}
                    className="mx-auto h-56 w-full rounded-2xl object-cover shadow-sm"
                  />
                  <p className="truncate text-xs font-semibold text-green-900">
                    {selectedImageName}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 py-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                    <Camera className="h-7 w-7" />
                  </div>
                  <p className="text-sm text-slate-600">{t.disease.emptyPreview}</p>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="leaf-upload-input"
              />

              <div className="mt-4 flex w-full flex-wrap justify-center gap-2.5">
                <label
                  htmlFor="leaf-upload-input"
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-green-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-green-900 transition"
                >
                  <Upload className="h-4 w-4" />
                  <span>{t.disease.chooseFileBtn}</span>
                </label>

                {selectedImage && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>{t.disease.clearBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Sample leaf quick selectors */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.disease.trySamplesLabel}
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleChooseSample('blight')}
                  className="cursor-pointer flex items-center gap-2 rounded-xl border border-green-200 bg-green-50/70 px-3 py-2.5 text-left text-xs font-bold text-green-950 hover:bg-green-100 transition"
                >
                  <FileImage className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>{t.disease.sampleBlightBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleChooseSample('healthy')}
                  className="cursor-pointer flex items-center gap-2 rounded-xl border border-green-200 bg-green-50/70 px-3 py-2.5 text-left text-xs font-bold text-green-950 hover:bg-green-100 transition"
                >
                  <FileImage className="h-4 w-4 shrink-0 text-green-700" />
                  <span>{t.disease.sampleHealthyBtn}</span>
                </button>
              </div>
            </div>

            {/* Scan Crop CTA */}
            <button
              type="button"
              disabled={!selectedImage || isScanning}
              onClick={handleScanCrop}
              className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-extrabold shadow-md transition ${
                !selectedImage || isScanning
                  ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                  : 'cursor-pointer bg-green-700 text-white hover:bg-green-800'
              }`}
            >
              <ScanSearch className="h-5 w-5" />
              <span>{isScanning ? t.disease.scanningBtn : t.disease.scanBtn}</span>
            </button>
          </div>

          {/* Future AI Integration Card */}
          <div className="rounded-3xl border border-green-200 bg-green-950 p-6 text-green-50 shadow-xs">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-5 w-5 text-green-400" />
              <h3 className="text-base font-bold text-white">{t.disease.futureTitle}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-green-200">{t.disease.futureDesc}</p>
            <div className="mt-3 rounded-xl bg-green-900/70 px-3 py-2 font-mono text-[11px] text-green-200">
              POST /api/v1/crop-disease/predict (Image → Model Inference Ready)
            </div>
          </div>
        </div>

        {/* Right: Results Section */}
        <div className="lg:col-span-7">
          {!result ? (
            <div className="flex h-full min-h-80 flex-col items-center justify-center rounded-3xl border border-green-100 bg-white p-8 text-center shadow-xs">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-green-50 text-green-700">
                <ShieldCheck className="h-9 w-9" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-green-950">{t.disease.resultHeading}</h2>
              <p className="mt-2 max-w-md text-sm text-slate-500">{t.disease.emptyPreview}</p>
            </div>
          ) : (
            <div className="space-y-6 rounded-3xl border border-green-200 bg-white p-6 shadow-sm sm:p-8">
              {/* Sample Demo Output Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-950">
                <AlertCircle className="h-4 w-4 text-amber-700" />
                <span>{t.disease.demoResultBadge}</span>
              </div>

              {/* Uploaded Image + Status */}
              <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
                <img
                  src={selectedImage}
                  alt={t.disease.previewAlt}
                  className="h-32 w-32 shrink-0 rounded-2xl object-cover ring-2 ring-green-200"
                />
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.disease.statusLabel}
                  </p>
                  <h2 className="text-xl font-extrabold text-green-950">
                    {language === 'hi' ? result.statusHi : result.statusEn}
                  </h2>
                  <p className="text-sm font-semibold text-green-800">
                    {t.disease.possibleDiseaseLabel}:{' '}
                    <span className="font-bold text-slate-900">
                      {language === 'hi' ? result.diseaseNameHi : result.diseaseNameEn}
                    </span>
                  </p>
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-green-900">
                  {t.disease.symptomsLabel}
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {(language === 'hi' ? result.symptomsHi : result.symptomsEn).map((sym) => (
                    <li key={sym} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prevention Guidance */}
              <div className="rounded-2xl bg-green-50/80 p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-green-900">
                  {t.disease.preventionLabel}
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {(language === 'hi' ? result.preventionHi : result.preventionEn).map((prev) => (
                    <li key={prev} className="flex items-start gap-2.5 text-sm text-green-950">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />
                      <span>{prev}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Next Steps */}
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-green-900">
                  {t.disease.nextStepsLabel}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {language === 'hi' ? result.nextStepsHi : result.nextStepsEn}
                </p>
              </div>

              {/* Expert Consultation Recommendation */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-green-200 bg-white p-5 sm:flex-row sm:items-center">
                <div>
                  <h4 className="text-base font-bold text-green-950">{t.disease.expertTitle}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {t.disease.expertDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-xl bg-green-900 px-4 py-3 text-xs font-bold text-white hover:bg-green-800 transition"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>{t.disease.contactExpertBtn}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
