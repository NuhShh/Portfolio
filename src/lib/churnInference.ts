export interface ChurnTree {
  f: number[];
  t: number[];
  l: number[];
  r: number[];
  p: number[];
}

export interface ChurnRfModel {
  version: string;
  model: string;
  n_estimators: number;
  max_depth: number;
  features: string[];
  binaryMaps: Record<string, Record<string, number>>;
  contractOrder: string[];
  paymentBaseline: string;
  trees: ChurnTree[];
}

export interface ParsedCsvPreview {
  headers: string[];
  rows: Record<string, string>[];
  totalRows: number;
  missingRequiredColumns: string[];
  hasTotalCharges: boolean;
  hasGroundTruth: boolean;
  hasCustomerId: boolean;
  validRowCount: number;
  droppedMissingCount: number;
  droppedDuplicateCount: number;
}

export interface ChurnPredictionRow {
  rowIndex: number;
  customerId: string;
  seniorCitizen: number;
  partner: string;
  dependents: string;
  tenure: number;
  contract: string;
  paperlessBilling: string;
  paymentMethod: string;
  monthlyCharges: number;
  probability: number;
  actualChurn: 0 | 1 | null;
  riskDrivers: string[];
}

export interface ChurnPipelineResult {
  rows: ChurnPredictionRow[];
  totalInputRows: number;
  scoredRows: number;
  droppedMissingCount: number;
  droppedDuplicateCount: number;
  droppedTotalCharges: boolean;
  hasGroundTruth: boolean;
  inferenceMs: number;
}

const REQUIRED_COLUMNS = [
  "SeniorCitizen",
  "Partner",
  "Dependents",
  "Tenure",
  "Contract",
  "PaperlessBilling",
  "PaymentMethod",
  "MonthlyCharges",
] as const;

/**
 * RFC-4180 compliant CSV parser handling quoted fields, escaped quotes, and CRLF/LF.
 */
export function parseCsvText(rawText: string): {
  headers: string[];
  records: Record<string, string>[];
} {
  const text = rawText.replace(/^\uFEFF/, "").trim();
  if (!text) return { headers: [], records: [] };

  const matrix: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field.trim());
      if (row.some((cell) => cell !== "")) {
        matrix.push(row);
      }
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some((cell) => cell !== "")) {
    matrix.push(row);
  }

  if (matrix.length === 0) return { headers: [], records: [] };

  const headers = matrix[0].map((h) => h.trim());
  const records: Record<string, string>[] = [];
  for (let r = 1; r < matrix.length; r++) {
    const values = matrix[r];
    const obj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      obj[headers[c]] = (values[c] ?? "").trim();
    }
    records.push(obj);
  }

  return { headers, records };
}

function buildHeaderLookup(headers: string[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const h of headers) {
    map.set(h.toLowerCase().replace(/\s+/g, ""), h);
  }
  return map;
}

function getField(
  record: Record<string, string>,
  lookup: Map<string, string>,
  canonical: string
): string {
  const actualKey = lookup.get(canonical.toLowerCase().replace(/\s+/g, ""));
  return actualKey ? (record[actualKey] ?? "").trim() : "";
}

function parseBinaryYesNo(raw: string): number | null {
  const norm = raw.trim().toLowerCase();
  if (norm === "yes" || norm === "1" || norm === "1.0" || norm === "true") {
    return 1;
  }
  if (norm === "no" || norm === "0" || norm === "0.0" || norm === "false") {
    return 0;
  }
  return null;
}

function parseContractOrdinal(raw: string): { code: number; label: string } | null {
  const norm = raw.trim().toLowerCase();
  if (norm === "month-to-month" || norm === "0" || norm === "0.0") {
    return { code: 0, label: "Month-to-month" };
  }
  if (norm === "one year" || norm === "1" || norm === "1.0") {
    return { code: 1, label: "One year" };
  }
  if (norm === "two year" || norm === "2" || norm === "2.0") {
    return { code: 2, label: "Two year" };
  }
  return null;
}

function parsePaymentMethod(raw: string): {
  creditCard: number;
  electronicCheck: number;
  mailedCheck: number;
  label: string;
} | null {
  const norm = raw.trim().toLowerCase();
  if (norm === "bank transfer (automatic)") {
    return {
      creditCard: 0,
      electronicCheck: 0,
      mailedCheck: 0,
      label: "Bank transfer (automatic)",
    };
  }
  if (norm === "credit card (automatic)") {
    return {
      creditCard: 1,
      electronicCheck: 0,
      mailedCheck: 0,
      label: "Credit card (automatic)",
    };
  }
  if (norm === "electronic check") {
    return {
      creditCard: 0,
      electronicCheck: 1,
      mailedCheck: 0,
      label: "Electronic check",
    };
  }
  if (norm === "mailed check") {
    return {
      creditCard: 0,
      electronicCheck: 0,
      mailedCheck: 1,
      label: "Mailed check",
    };
  }
  return null;
}

function encodeRecord(
  record: Record<string, string>,
  lookup: Map<string, string>,
  index: number
): {
  vector: number[];
  customerId: string;
  seniorCitizen: number;
  partner: string;
  dependents: string;
  tenure: number;
  contract: string;
  paperlessBilling: string;
  paymentMethod: string;
  monthlyCharges: number;
  actualChurn: 0 | 1 | null;
  dedupeKey: string;
} | null {
  const senior = parseBinaryYesNo(getField(record, lookup, "SeniorCitizen"));
  const partner = parseBinaryYesNo(getField(record, lookup, "Partner"));
  const dependents = parseBinaryYesNo(getField(record, lookup, "Dependents"));
  const paperless = parseBinaryYesNo(getField(record, lookup, "PaperlessBilling"));
  const tenureRaw = getField(record, lookup, "Tenure");
  const monthlyRaw = getField(record, lookup, "MonthlyCharges");
  const tenure = tenureRaw === "" ? NaN : Number(tenureRaw);
  const monthlyCharges = monthlyRaw === "" ? NaN : Number(monthlyRaw);
  const contract = parseContractOrdinal(getField(record, lookup, "Contract"));
  const payment = parsePaymentMethod(getField(record, lookup, "PaymentMethod"));

  if (
    senior === null ||
    partner === null ||
    dependents === null ||
    paperless === null ||
    !Number.isFinite(tenure) ||
    !Number.isFinite(monthlyCharges) ||
    !contract ||
    !payment
  ) {
    return null;
  }

  const rawId = getField(record, lookup, "customerID");
  const customerId = rawId || `CUST-${String(index + 1).padStart(3, "0")}`;
  const rawChurn = getField(record, lookup, "Churn");
  const parsedChurn = rawChurn ? parseBinaryYesNo(rawChurn) : null;

  // Exact 10-feature order from project1.ipynb CELL 89
  const vector = [
    senior,
    partner,
    dependents,
    tenure,
    contract.code,
    paperless,
    monthlyCharges,
    payment.creditCard,
    payment.electronicCheck,
    payment.mailedCheck,
  ];

  const dedupeKey = `${vector.join("|")}|${parsedChurn ?? ""}`;

  return {
    vector,
    customerId,
    seniorCitizen: senior,
    partner: partner === 1 ? "Yes" : "No",
    dependents: dependents === 1 ? "Yes" : "No",
    tenure,
    contract: contract.label,
    paperlessBilling: paperless === 1 ? "Yes" : "No",
    paymentMethod: payment.label,
    monthlyCharges,
    actualChurn: parsedChurn === 0 || parsedChurn === 1 ? parsedChurn : null,
    dedupeKey,
  };
}

export function inspectCsv(csvText: string): ParsedCsvPreview {
  const { headers, records } = parseCsvText(csvText);
  const lookup = buildHeaderLookup(headers);

  const missingRequiredColumns = REQUIRED_COLUMNS.filter(
    (col) => !lookup.has(col.toLowerCase())
  );
  const hasTotalCharges = lookup.has("totalcharges");
  const hasGroundTruth = lookup.has("churn");
  const hasCustomerId = lookup.has("customerid");

  let validRowCount = 0;
  let droppedMissingCount = 0;
  let droppedDuplicateCount = 0;

  if (missingRequiredColumns.length === 0) {
    const seen = new Set<string>();
    records.forEach((rec, i) => {
      const encoded = encodeRecord(rec, lookup, i);
      if (!encoded) {
        droppedMissingCount++;
        return;
      }
      if (seen.has(encoded.dedupeKey)) {
        droppedDuplicateCount++;
        return;
      }
      seen.add(encoded.dedupeKey);
      validRowCount++;
    });
  }

  return {
    headers,
    rows: records.slice(0, 5),
    totalRows: records.length,
    missingRequiredColumns: [...missingRequiredColumns],
    hasTotalCharges,
    hasGroundTruth,
    hasCustomerId,
    validRowCount,
    droppedMissingCount,
    droppedDuplicateCount,
  };
}

function predictSingleProbability(vector: number[], trees: ChurnTree[]): number {
  let sum = 0;
  const count = trees.length;
  for (let i = 0; i < count; i++) {
    const { f, t, l, r, p } = trees[i];
    let node = 0;
    while (f[node] >= 0) {
      node = vector[f[node]] <= t[node] ? l[node] : r[node];
    }
    sum += p[node];
  }
  return count > 0 ? sum / count : 0;
}

function extractRiskDrivers(
  contract: string,
  tenure: number,
  paymentMethod: string,
  monthlyCharges: number,
  paperlessBilling: string,
  seniorCitizen: number
): string[] {
  const drivers: string[] = [];
  if (contract === "Month-to-month") drivers.push("Month-to-month");
  if (tenure <= 12) drivers.push(`Short tenure (${tenure} mo)`);
  if (paymentMethod === "Electronic check") drivers.push("Electronic check");
  if (monthlyCharges >= 70) drivers.push(`High bill ($${monthlyCharges.toFixed(0)})`);
  if (paperlessBilling === "Yes" && drivers.length < 3) drivers.push("Paperless billing");
  if (seniorCitizen === 1 && drivers.length < 3) drivers.push("Senior account");

  if (drivers.length === 0) {
    if (contract === "Two year" || contract === "One year") {
      drivers.push(`${contract} lock-in`);
    }
    if (tenure >= 36) {
      drivers.push(`Loyal (${tenure} mo)`);
    }
  }
  return drivers.slice(0, 2);
}

export function runChurnPipeline(
  csvText: string,
  model: ChurnRfModel
): ChurnPipelineResult {
  const t0 = performance.now();
  const { headers, records } = parseCsvText(csvText);
  const lookup = buildHeaderLookup(headers);

  const missing = REQUIRED_COLUMNS.filter((col) => !lookup.has(col.toLowerCase()));
  if (missing.length > 0) {
    throw new Error(`Missing required columns: ${missing.join(", ")}`);
  }

  const droppedTotalCharges = lookup.has("totalcharges");
  let droppedMissingCount = 0;
  let droppedDuplicateCount = 0;
  let hasGroundTruth = false;

  const seen = new Set<string>();
  const scored: ChurnPredictionRow[] = [];

  for (let i = 0; i < records.length; i++) {
    const encoded = encodeRecord(records[i], lookup, i);
    if (!encoded) {
      droppedMissingCount++;
      continue;
    }
    if (seen.has(encoded.dedupeKey)) {
      droppedDuplicateCount++;
      continue;
    }
    seen.add(encoded.dedupeKey);

    if (encoded.actualChurn !== null) {
      hasGroundTruth = true;
    }

    const probability = predictSingleProbability(encoded.vector, model.trees);
    scored.push({
      rowIndex: i + 1,
      customerId: encoded.customerId,
      seniorCitizen: encoded.seniorCitizen,
      partner: encoded.partner,
      dependents: encoded.dependents,
      tenure: encoded.tenure,
      contract: encoded.contract,
      paperlessBilling: encoded.paperlessBilling,
      paymentMethod: encoded.paymentMethod,
      monthlyCharges: encoded.monthlyCharges,
      probability,
      actualChurn: encoded.actualChurn,
      riskDrivers: extractRiskDrivers(
        encoded.contract,
        encoded.tenure,
        encoded.paymentMethod,
        encoded.monthlyCharges,
        encoded.paperlessBilling,
        encoded.seniorCitizen
      ),
    });
  }

  const inferenceMs = Math.max(1, Math.round(performance.now() - t0));

  return {
    rows: scored,
    totalInputRows: records.length,
    scoredRows: scored.length,
    droppedMissingCount,
    droppedDuplicateCount,
    droppedTotalCharges,
    hasGroundTruth,
    inferenceMs,
  };
}

export function buildPredictionsCsv(
  rows: ChurnPredictionRow[],
  threshold: number
): string {
  const headers = [
    "customerID",
    "Tenure",
    "Contract",
    "PaymentMethod",
    "MonthlyCharges",
    "ChurnProbability",
    "RiskTier",
    "PredictedChurn",
  ];
  const includeActual = rows.some((r) => r.actualChurn !== null);
  if (includeActual) headers.push("ActualChurn");

  const escape = (val: string | number) => {
    const s = String(val);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const lines = [headers.join(",")];
  for (const r of rows) {
    const isChurn = r.probability >= threshold;
    const tier =
      r.probability >= 0.7 ? "High" : r.probability >= threshold ? "Medium" : "Low";
    const cols: (string | number)[] = [
      r.customerId,
      r.tenure,
      r.contract,
      r.paymentMethod,
      r.monthlyCharges.toFixed(2),
      r.probability.toFixed(4),
      tier,
      isChurn ? "Yes" : "No",
    ];
    if (includeActual) {
      cols.push(r.actualChurn === 1 ? "Yes" : r.actualChurn === 0 ? "No" : "");
    }
    lines.push(cols.map(escape).join(","));
  }
  return lines.join("\n");
}
