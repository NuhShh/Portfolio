"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Play,
  RotateCcw,
  Upload,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  buildPredictionsCsv,
  inspectCsv,
  runChurnPipeline,
  type ChurnPipelineResult,
  type ChurnRfModel,
  type ParsedCsvPreview,
} from "@/lib/churnInference";

const COPY = {
  en: {
    eyebrow: "Interactive ML pipeline",
    heading: "Try the churn prediction pipeline",
    subtitle:
      "Upload a CSV or load 25 unseen test customers to score churn risk live in your browser.",
    dropTitle: "Drop a customer CSV here, or browse",
    dropHint:
      "Uses the 8 subscriber fields (SeniorCitizen, Partner, Dependents, Tenure, Contract, PaperlessBilling, PaymentMethod, MonthlyCharges).",
    chooseFile: "Choose CSV",
    loadSample: "Load sample data (25 customers)",
    downloadTemplate: "Download CSV template",
    loadedLabel: "Loaded dataset",
    clearFile: "Clear",
    rowsDetected: "rows detected",
    validRows: "valid rows ready",
    droppedInfo: "dropped (missing/duplicate)",
    vifPruned: "TotalCharges auto-excluded (VIF)",
    groundTruthFound: "Churn labels detected (live audit enabled)",
    previewCaption: "Preview of first 5 rows",
    runBtn: "Run prediction pipeline",
    runningBtn: "Running 439-tree Random Forest...",
    missingColsPrefix: "CSV is missing required columns:",
    emptyError: "No valid rows left after removing missing or invalid values.",
    loadError: "Could not load the model or sample CSV. Please try again.",
    steps: [
      { num: "01", label: "Validate & clean" },
      { num: "02", label: "Encode 10 features" },
      { num: "03", label: "439-tree Optuna RF" },
      { num: "04", label: "Risk scoring" },
    ],
    kpiScored: "Customers scored",
    kpiScoredMeta: "439 trees",
    kpiChurners: "Predicted churners",
    kpiChurnersMeta: "Cutoff",
    kpiRevenue: "Monthly revenue at risk",
    kpiRevenueMeta: "Sum of flagged MonthlyCharges",
    kpiAvgProb: "Avg. churn probability",
    kpiAvgProbMeta: "Optuna RF + SMOTE",
    tenureUnit: "mo",
    swipeHint: "Swipe table horizontally to see risk signals & predictions →",
    thresholdLabel: "Decision threshold",
    thresholdHint:
      "Lower threshold catches more churners (higher recall); higher threshold focuses retention budget on top risks.",
    presetRecall: "High recall (0.40)",
    presetDefault: "Default (0.50)",
    presetFocused: "Focused (0.60)",
    evalBannerTitle: "Live accuracy on uploaded ground-truth labels",
    evalRecall: "Recall",
    evalPrecision: "Precision",
    evalF1: "F1-Score",
    evalCaught: "Churners caught",
    filterAll: "All customers",
    filterChurn: "At-risk only",
    exportBtn: "Download results (.csv)",
    colId: "Customer ID",
    colTenure: "Tenure",
    colContract: "Contract",
    colMonthly: "Monthly",
    colProb: "Churn probability",
    colDrivers: "Main risk signals",
    colPred: "Prediction",
    colActual: "Actual",
    tierHigh: "High",
    tierMedium: "Medium",
    tierLow: "Low",
    predChurn: "Churn",
    predStay: "Stay",
    showAll: "Show all",
    showTop: "Show top 10",
    noChurnRows: "No customers exceed the current churn threshold.",
  },
  id: {
    eyebrow: "Pipeline ML interaktif",
    heading: "Coba pipeline prediksi churn langsung",
    subtitle:
      "Unggah CSV atau muat 25 data uji nyata untuk memprediksi risiko churn langsung di browser.",
    dropTitle: "Tarik file CSV pelanggan ke sini, atau pilih file",
    dropHint:
      "Memakai 8 kolom pelanggan (SeniorCitizen, Partner, Dependents, Tenure, Contract, PaperlessBilling, PaymentMethod, MonthlyCharges).",
    chooseFile: "Pilih CSV",
    loadSample: "Muat data contoh (25 pelanggan)",
    downloadTemplate: "Unduh template CSV",
    loadedLabel: "Dataset termuat",
    clearFile: "Hapus",
    rowsDetected: "baris terdeteksi",
    validRows: "baris valid siap diprediksi",
    droppedInfo: "dibuang (kosong/duplikat)",
    vifPruned: "TotalCharges otomatis dibuang (VIF)",
    groundTruthFound: "Kolom Churn terdeteksi (evaluasi otomatis aktif)",
    previewCaption: "Pratinjau 5 baris pertama",
    runBtn: "Jalankan pipeline prediksi",
    runningBtn: "Menjalankan 439 pohon Random Forest...",
    missingColsPrefix: "File CSV belum memiliki kolom wajib:",
    emptyError: "Tidak ada baris valid tersisa setelah pembersihan data kosong/tidak valid.",
    loadError: "Gagal memuat model atau file contoh. Silakan coba lagi.",
    steps: [
      { num: "01", label: "Validasi & bersihkan" },
      { num: "02", label: "Encoding 10 fitur" },
      { num: "03", label: "439 pohon Optuna RF" },
      { num: "04", label: "Skor risiko" },
    ],
    kpiScored: "Pelanggan diprediksi",
    kpiScoredMeta: "439 pohon",
    kpiChurners: "Diprediksi churn",
    kpiChurnersMeta: "Batas",
    kpiRevenue: "Potensi omzet berisiko / bln",
    kpiRevenueMeta: "Total MonthlyCharges berisiko",
    kpiAvgProb: "Rata-rata risiko churn",
    kpiAvgProbMeta: "Optuna RF + SMOTE",
    tenureUnit: "bln",
    swipeHint: "Geser tabel ke samping untuk lihat sinyal risiko & prediksi →",
    thresholdLabel: "Batas ambang (threshold)",
    thresholdHint:
      "Threshold lebih rendah menangkap lebih banyak churner (recall naik); lebih tinggi memfokuskan anggaran retensi ke risiko tertinggi.",
    presetRecall: "Recall tinggi (0.40)",
    presetDefault: "Default (0.50)",
    presetFocused: "Fokus budget (0.60)",
    evalBannerTitle: "Evaluasi langsung terhadap label Churn di CSV",
    evalRecall: "Recall",
    evalPrecision: "Precision",
    evalF1: "F1-Score",
    evalCaught: "Churn tertangkap",
    filterAll: "Semua pelanggan",
    filterChurn: "Berisiko churn saja",
    exportBtn: "Unduh hasil (.csv)",
    colId: "ID Pelanggan",
    colTenure: "Tenure",
    colContract: "Kontrak",
    colMonthly: "Tagihan/bln",
    colProb: "Probabilitas churn",
    colDrivers: "Sinyal risiko utama",
    colPred: "Prediksi",
    colActual: "Aktual",
    tierHigh: "Tinggi",
    tierMedium: "Sedang",
    tierLow: "Rendah",
    predChurn: "Churn",
    predStay: "Bertahan",
    showAll: "Tampilkan semua",
    showTop: "Tampilkan 10 teratas",
    noChurnRows: "Tidak ada pelanggan yang melewati threshold saat ini.",
  },
} as const;

export function ChurnPredictorDemo() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const modelCacheRef = useRef<ChurnRfModel | null>(null);

  const [fileName, setFileName] = useState<string>("");
  const [csvText, setCsvText] = useState<string>("");
  const [preview, setPreview] = useState<ParsedCsvPreview | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [isRunning, setIsRunning] = useState(false);
  const [activePipeStep, setActivePipeStep] = useState<number>(-1);
  const [result, setResult] = useState<ChurnPipelineResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const [threshold, setThreshold] = useState<number>(0.5);
  const [filterMode, setFilterMode] = useState<"all" | "churn">("all");
  const [showAllRows, setShowAllRows] = useState(false);

  const handleLoadText = (text: string, name: string) => {
    setErrorMsg("");
    setResult(null);
    setActivePipeStep(-1);
    setShowAllRows(false);
    setFilterMode("all");
    setFileName(name);
    setCsvText(text);

    const parsed = inspectCsv(text);
    setPreview(parsed);
    if (parsed.missingRequiredColumns.length > 0) {
      setErrorMsg(
        `${t.missingColsPrefix} ${parsed.missingRequiredColumns.join(", ")}`
      );
    } else if (parsed.validRowCount === 0) {
      setErrorMsg(t.emptyError);
    }
  };

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      handleLoadText(text, file.name);
    } catch {
      setErrorMsg(t.loadError);
    }
  };

  const handleLoadSample = async () => {
    setErrorMsg("");
    try {
      const res = await fetch("/data/churn-sample.csv");
      if (!res.ok) throw new Error("Failed to fetch sample CSV");
      const text = await res.text();
      handleLoadText(text, "churn-sample-25-unseen.csv");
    } catch {
      setErrorMsg(t.loadError);
    }
  };

  const handleClear = () => {
    setFileName("");
    setCsvText("");
    setPreview(null);
    setResult(null);
    setErrorMsg("");
    setActivePipeStep(-1);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleRunPipeline = async () => {
    if (!csvText || !preview || preview.missingRequiredColumns.length > 0) return;

    setIsRunning(true);
    setErrorMsg("");
    setResult(null);
    setActivePipeStep(0);

    try {
      let model = modelCacheRef.current;
      if (!model) {
        const res = await fetch("/models/churn-rf.json");
        if (!res.ok) throw new Error("Failed to fetch churn model");
        model = (await res.json()) as ChurnRfModel;
        modelCacheRef.current = model;
      }

      // Brief visual progression through the real pipeline steps so recruiters follow the workflow
      await new Promise((r) => setTimeout(r, 110));
      setActivePipeStep(1);
      await new Promise((r) => setTimeout(r, 110));
      setActivePipeStep(2);

      const output = runChurnPipeline(csvText, model);
      if (output.scoredRows === 0) {
        setErrorMsg(t.emptyError);
        setActivePipeStep(-1);
        setIsRunning(false);
        return;
      }

      await new Promise((r) => setTimeout(r, 110));
      setActivePipeStep(3);
      setResult(output);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.loadError);
      setActivePipeStep(-1);
    } finally {
      setIsRunning(false);
    }
  };

  const sortedRows = useMemo(() => {
    if (!result) return [];
    const copy = [...result.rows].sort((a, b) => b.probability - a.probability);
    if (filterMode === "churn") {
      return copy.filter((r) => r.probability >= threshold);
    }
    return copy;
  }, [result, filterMode, threshold]);

  const summary = useMemo(() => {
    if (!result || result.rows.length === 0) return null;
    const total = result.rows.length;
    let churnCount = 0;
    let revenueAtRisk = 0;
    let probSum = 0;
    let tp = 0;
    let fp = 0;
    let fn = 0;
    let tn = 0;

    for (const r of result.rows) {
      const pred = r.probability >= threshold ? 1 : 0;
      probSum += r.probability;
      if (pred === 1) {
        churnCount++;
        revenueAtRisk += r.monthlyCharges;
      }
      if (r.actualChurn !== null) {
        if (pred === 1 && r.actualChurn === 1) tp++;
        else if (pred === 1 && r.actualChurn === 0) fp++;
        else if (pred === 0 && r.actualChurn === 1) fn++;
        else tn++;
      }
    }

    const actualPos = tp + fn;
    const recall = actualPos > 0 ? tp / actualPos : 0;
    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const f1 =
      recall + precision > 0 ? (2 * recall * precision) / (recall + precision) : 0;

    return {
      total,
      churnCount,
      churnPct: (churnCount / total) * 100,
      revenueAtRisk,
      avgProb: (probSum / total) * 100,
      hasEval: actualPos + fp + tn > 0,
      tp,
      fp,
      fn,
      tn,
      actualPos,
      recall: recall * 100,
      precision: precision * 100,
      f1: f1 * 100,
    };
  }, [result, threshold]);

  const handleExportCsv = () => {
    if (!result) return;
    const csvOut = buildPredictionsCsv(sortedRows, threshold);
    const blob = new Blob([csvOut], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `churn-predictions-t${Math.round(threshold * 100)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleRows = showAllRows ? sortedRows : sortedRows.slice(0, 10);
  const canRun =
    Boolean(preview) &&
    preview!.missingRequiredColumns.length === 0 &&
    preview!.validRowCount > 0 &&
    !isRunning;

  return (
    <section
      id="live-predictor"
      className="detail-section section--white section--detail-tinted"
      aria-labelledby="predictor-heading"
    >
      <div className="container">
        <div className="predictor-head">
          <div>
            <h2 id="predictor-heading" className="predictor-title">
              {t.heading}
            </h2>
            <p className="predictor-subtitle">{t.subtitle}</p>
          </div>
          <a
            href="/data/churn-template.csv"
            download="churn-template.csv"
            className="predictor-template-link"
          >
            <Download size={14} aria-hidden="true" />
            <span>{t.downloadTemplate}</span>
          </a>
        </div>

        {/* Single Clean Upload Dropzone (Zero Box-in-Box Nesting) */}
        <div className="predictor-body">
          <div
            className={`predictor-dropzone ${
              dragActive ? "predictor-dropzone--active" : ""
            } ${preview ? "predictor-dropzone--compact" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              handleFileSelected(e.dataTransfer.files?.[0]);
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              className="visually-hidden"
              id="churn-csv-input"
              onChange={(e) => handleFileSelected(e.target.files?.[0])}
            />

            {!preview ? (
              <div className="predictor-dropzone__empty">
                <div className="predictor-dropzone__lead">
                  <div className="predictor-dropzone__icon" aria-hidden="true">
                    <Upload size={19} />
                  </div>
                  <div className="predictor-dropzone__copy">
                    <p className="predictor-dropzone__title">{t.dropTitle}</p>
                    <p className="predictor-dropzone__hint">{t.dropHint}</p>
                  </div>
                </div>
                <div className="predictor-dropzone__btns">
                  <button
                    type="button"
                    className="btn btn--primary btn--compact"
                    onClick={handleLoadSample}
                  >
                    <FileSpreadsheet size={15} aria-hidden="true" />
                    <span>{t.loadSample}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--compact"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <span>{t.chooseFile}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="predictor-loaded">
                <div className="predictor-loaded__meta">
                  <div className="predictor-loaded__file">
                    <FileSpreadsheet size={18} aria-hidden="true" />
                    <span className="predictor-loaded__name">{fileName}</span>
                    <span className="predictor-loaded__count">
                      {preview.totalRows} {t.rowsDetected} &middot;{" "}
                      {preview.validRowCount} {t.validRows}
                    </span>
                  </div>
                  <div className="predictor-loaded__actions">
                    <button
                      type="button"
                      className="predictor-text-btn"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {t.chooseFile}
                    </button>
                    <button
                      type="button"
                      className="predictor-text-btn"
                      onClick={handleClear}
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      <span>{t.clearFile}</span>
                    </button>
                  </div>
                </div>

                <div className="predictor-chips">
                  {preview.droppedMissingCount + preview.droppedDuplicateCount >
                    0 && (
                    <span className="predictor-chip">
                      {preview.droppedMissingCount +
                        preview.droppedDuplicateCount}{" "}
                      {t.droppedInfo}
                    </span>
                  )}
                  {preview.hasTotalCharges && (
                    <span className="predictor-chip">{t.vifPruned}</span>
                  )}
                  {preview.hasGroundTruth && (
                    <span className="predictor-chip predictor-chip--accent">
                      {t.groundTruthFound}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="predictor-error" role="alert">
              <AlertCircle size={16} aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Compact 5-row CSV preview before/after running */}
          {preview && preview.rows.length > 0 && !errorMsg && (
            <div className="predictor-preview">
              <div className="predictor-preview__bar">
                <span className="predictor-preview__caption">
                  {t.previewCaption}
                </span>
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={!canRun}
                  onClick={handleRunPipeline}
                >
                  <Play size={15} aria-hidden="true" />
                  <span>{isRunning ? t.runningBtn : t.runBtn}</span>
                </button>
              </div>

              <div className="table-scroll">
                <table className="data-table predictor-mini-table">
                  <thead>
                    <tr>
                      {preview.headers.slice(0, 8).map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.rows.map((r, i) => (
                      <tr key={i}>
                        {preview.headers.slice(0, 8).map((h) => (
                          <td key={h}>{r[h] || "—"}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Live Pipeline Stepper */}
          {activePipeStep >= 0 && (
            <ol className="predictor-steps" aria-label="Pipeline execution status">
              {t.steps.map((s, idx) => {
                const done = activePipeStep > idx || Boolean(result);
                const active = activePipeStep === idx && isRunning;
                return (
                  <li
                    key={s.num}
                    className={`predictor-step ${
                      done
                        ? "predictor-step--done"
                        : active
                          ? "predictor-step--active"
                          : ""
                    }`}
                  >
                    <span className="predictor-step__icon" aria-hidden="true">
                      {done ? <CheckCircle2 size={14} /> : s.num}
                    </span>
                    <span className="predictor-step__label">{s.label}</span>
                  </li>
                );
              })}
            </ol>
          )}

          {/* Prediction Results Panel */}
          {result && summary && (
            <div className="predictor-results" aria-live="polite">
              {/* 4 Business KPI Cards */}
              <div className="predictor-kpis">
                <div className="predictor-kpi">
                  <span className="predictor-kpi__label">{t.kpiScored}</span>
                  <span className="predictor-kpi__val">{summary.total}</span>
                  <span className="predictor-kpi__meta">
                    {result.inferenceMs} ms &middot; {t.kpiScoredMeta}
                  </span>
                </div>
                <div className="predictor-kpi predictor-kpi--highlight">
                  <span className="predictor-kpi__label">{t.kpiChurners}</span>
                  <span className="predictor-kpi__val">
                    {summary.churnCount}{" "}
                    <small>({summary.churnPct.toFixed(1)}%)</small>
                  </span>
                </div>
                <div className="predictor-kpi">
                  <span className="predictor-kpi__label">{t.kpiRevenue}</span>
                  <span className="predictor-kpi__val">
                    ${summary.revenueAtRisk.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="predictor-kpi">
                  <span className="predictor-kpi__label">{t.kpiAvgProb}</span>
                  <span className="predictor-kpi__val">
                    {summary.avgProb.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Interactive Threshold Control */}
              <div className="predictor-threshold">
                <div className="predictor-threshold__top">
                  <label
                    htmlFor="churn-threshold-slider"
                    className="predictor-threshold__label"
                  >
                    {t.thresholdLabel}:{" "}
                    <strong className="num">
                      {threshold.toFixed(2)} ({Math.round(threshold * 100)}%)
                    </strong>
                  </label>
                  <div className="predictor-presets">
                    {[
                      { val: 0.4, label: t.presetRecall },
                      { val: 0.5, label: t.presetDefault },
                      { val: 0.6, label: t.presetFocused },
                    ].map((preset) => (
                      <button
                        key={preset.val}
                        type="button"
                        onClick={() => setThreshold(preset.val)}
                        className={`predictor-preset ${
                          Math.abs(threshold - preset.val) < 0.005
                            ? "predictor-preset--active"
                            : ""
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id="churn-threshold-slider"
                  type="range"
                  min={0.3}
                  max={0.7}
                  step={0.01}
                  value={threshold}
                  onChange={(e) => setThreshold(parseFloat(e.target.value))}
                  className="predictor-slider"
                />
              </div>

              {/* Bonus Live Evaluation Strip if Churn column is present */}
              {summary.hasEval && (
                <div className="predictor-eval">
                  <span className="predictor-eval__title">
                    {t.evalBannerTitle}
                  </span>
                  <div className="predictor-eval__stats">
                    <span>
                      {t.evalRecall}:{" "}
                      <strong>{summary.recall.toFixed(1)}%</strong>
                    </span>
                    <span>
                      {t.evalCaught}:{" "}
                      <strong>
                        {summary.tp} / {summary.actualPos}
                      </strong>
                    </span>
                    <span>
                      {t.evalPrecision}:{" "}
                      <strong>{summary.precision.toFixed(1)}%</strong>
                    </span>
                    <span>
                      {t.evalF1}: <strong>{summary.f1.toFixed(1)}%</strong>
                    </span>
                  </div>
                </div>
              )}

              {/* Results Table Controls */}
              <div className="predictor-table-bar">
                <div className="predictor-filters" role="group" aria-label="Filter predictions">
                  <button
                    type="button"
                    onClick={() => {
                      setFilterMode("all");
                      setShowAllRows(false);
                    }}
                    className={`predictor-filter ${
                      filterMode === "all" ? "predictor-filter--active" : ""
                    }`}
                  >
                    {t.filterAll} ({summary.total})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterMode("churn");
                      setShowAllRows(false);
                    }}
                    className={`predictor-filter ${
                      filterMode === "churn" ? "predictor-filter--active" : ""
                    }`}
                  >
                    {t.filterChurn} ({summary.churnCount})
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn--compact"
                  onClick={handleExportCsv}
                >
                  <Download size={14} aria-hidden="true" />
                  <span>{t.exportBtn}</span>
                </button>
              </div>

              {/* Predictions Table */}
              {visibleRows.length === 0 ? (
                <p className="predictor-empty-msg">{t.noChurnRows}</p>
              ) : (
                <>
                <div className="table-scroll__hint" aria-hidden="true">
                  {t.swipeHint}
                </div>
                <div className="table-scroll">
                  <table className="data-table predictor-table">
                    <thead>
                      <tr>
                        <th scope="col">{t.colId}</th>
                        <th scope="col" className="num">
                          {t.colTenure}
                        </th>
                        <th scope="col">{t.colContract}</th>
                        <th scope="col" className="num">
                          {t.colMonthly}
                        </th>
                        <th scope="col">{t.colProb}</th>
                        <th scope="col">{t.colDrivers}</th>
                        <th scope="col">{t.colPred}</th>
                        {result.hasGroundTruth && (
                          <th scope="col">{t.colActual}</th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {visibleRows.map((row) => {
                        const isChurn = row.probability >= threshold;
                        const tierClass =
                          row.probability >= 0.7
                            ? "risk-high"
                            : isChurn
                              ? "risk-med"
                              : "risk-low";
                        const localizedDrivers =
                          lang === "id"
                            ? row.riskDrivers.map((d) =>
                                d
                                  .replace(/^Month-to-month$/, "Kontrak bulanan")
                                  .replace(/^Short tenure \((\d+) mo\)$/, "Tenure singkat ($1 bln)")
                                  .replace(/^High bill \(\$(\d+)\)$/, "Tagihan tinggi ($$$1)")
                                  .replace(/^Paperless billing$/, "Tagihan paperless")
                                  .replace(/^Senior account$/, "Akun senior")
                                  .replace(/^Two year lock-in$/, "Kontrak 2 tahun")
                                  .replace(/^One year lock-in$/, "Kontrak 1 tahun")
                                  .replace(/^Loyal \((\d+) mo\)$/, "Pelanggan lama ($1 bln)")
                              )
                            : row.riskDrivers;
                        return (
                          <tr
                            key={`${row.customerId}-${row.rowIndex}`}
                            className={isChurn ? "predictor-row--risk" : ""}
                          >
                            <td className="predictor-id">{row.customerId}</td>
                            <td className="num">
                              {row.tenure} {t.tenureUnit}
                            </td>
                            <td>{row.contract}</td>
                            <td className="num">
                              ${row.monthlyCharges.toFixed(2)}
                            </td>
                            <td>
                              <div className="risk-meter">
                                <div className="risk-meter__track">
                                  <div
                                    className={`risk-meter__fill ${tierClass}`}
                                    style={{
                                      width: `${Math.round(row.probability * 100)}%`,
                                    }}
                                  />
                                </div>
                                <span className="risk-meter__num">
                                  {(row.probability * 100).toFixed(1)}%
                                </span>
                              </div>
                            </td>
                            <td className="predictor-drivers">
                              {localizedDrivers.join(" · ") || "—"}
                            </td>
                            <td>
                              <span
                                className={`pred-badge ${
                                  isChurn
                                    ? "pred-badge--churn"
                                    : "pred-badge--stay"
                                }`}
                              >
                                {isChurn ? t.predChurn : t.predStay}
                              </span>
                            </td>
                            {result.hasGroundTruth && (
                              <td>
                                {row.actualChurn === 1
                                  ? t.predChurn
                                  : row.actualChurn === 0
                                    ? t.predStay
                                    : "—"}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                </>
              )}

              {sortedRows.length > 10 && (
                <div className="predictor-more">
                  <button
                    type="button"
                    className="predictor-text-btn"
                    onClick={() => setShowAllRows((v) => !v)}
                  >
                    {showAllRows
                      ? t.showTop
                      : `${t.showAll} (${sortedRows.length})`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
