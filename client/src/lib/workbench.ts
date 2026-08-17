/**
 * Control Room Ledger data model: client-side case construction, local persistence,
 * and transparent spreadsheet interchange. No data leaves the user’s browser.
 */
import * as XLSX from "xlsx";

export const YEARS = ["Y0", "Y1", "Y2", "Y3", "Y4", "Y5"] as const;
export type DriverCategory = "OTM" | "GTM" | "Custom";
export type DriverType = "Benefit" | "Cost";

export type ValueDriver = {
  id: string;
  name: string;
  category: DriverCategory;
  type: DriverType;
  values: number[];
  confidence: "Verified" | "To validate" | "Opportunity";
  note: string;
};

export type WorkbenchScenario = {
  id: string;
  label: string;
  cn: string;
  color: string;
  rate: number;
  confidence: number;
  realizationRate: number;
  costFactor: number;
  dataSource: "example" | "manual" | "excel";
  note: string;
  drivers: ValueDriver[];
};

export type WorkbookFieldMapping = {
  scenario?: string;
  driverName?: string;
  type?: string;
  category?: string;
  rate?: string;
  realizationRate?: string;
  costFactor?: string;
  years: Record<string, string | undefined>;
};

export type WorkbookPreview = {
  fileName: string;
  sheets: Array<{ name: string; rowCount: number; columns: string[] }>;
  selectedSheet: string;
  columns: string[];
  sampleRows: Record<string, unknown>[];
  mapping: WorkbookFieldMapping;
};

export type QuickEstimateInputs = {
  logisticsSpend: number;
  tradeSpend: number;
  logisticsSavingsRate: number;
  tradeSavingsRate: number;
  coverage: number;
  implementationCost: number;
  annualRunCost: number;
  implementationMonths: number;
  realizationRate: number;
  discountRate: number;
};

const COLORS = ["#135B44", "#1F4E78", "#C55A11", "#765398", "#A87022", "#417A83"];
export const STORAGE_KEY = "otm-gtm-business-case-workbench-v1";

const id = () => `row-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const numeric = (value: unknown) => (Number.isFinite(Number(value)) ? Number(value) : 0);

export const defaultScenarios: WorkbenchScenario[] = [
  { id: "conservative", label: "Conservative", cn: "下行情景", color: "#FF9F0A", rate: 0.14, confidence: 0.58, realizationRate: 1, costFactor: 1, dataSource: "example", note: "采用速度低于预期，北美以外自报关覆盖延后。", drivers: [
    { id: "c-benefit", name: "GTM / OTM 运营收益", category: "GTM", type: "Benefit", values: [0, 2, 3.5, 5.3, 7.2, 8.5], confidence: "To validate", note: "包括效率、代理费和落地成本收益。" },
    { id: "c-cost", name: "实施与运行成本", category: "Custom", type: "Cost", values: [5.3, 4.6, 3.3, 2.6, 2.2, 2.2], confidence: "Verified", note: "包括实施、集成、内部投入和持续运营。" },
  ] },
  { id: "base", label: "Base", cn: "基准情景", color: "#0A84FF", rate: 0.12, confidence: 0.76, realizationRate: 1, costFactor: 1, dataSource: "example", note: "按当前路线图实现北美、EMEA 与核心代理费优化范围。", drivers: [
    { id: "b-benefit", name: "GTM / OTM 运营收益", category: "GTM", type: "Benefit", values: [0, 3.2, 5.8, 8.8, 11.2, 12.5], confidence: "Verified", note: "包括效率、代理费和落地成本收益。" },
    { id: "b-cost", name: "实施与运行成本", category: "Custom", type: "Cost", values: [4.8, 4, 3.1, 2.5, 2.1, 2.1], confidence: "Verified", note: "包括实施、集成、内部投入和持续运营。" },
  ] },
  { id: "upside", label: "Upside", cn: "上行情景", color: "#64D2FF", rate: 0.1, confidence: 0.49, realizationRate: 1, costFactor: 1, dataSource: "example", note: "FTA、Drawback 与供应商来源优化扩展至全球主要贸易流。", drivers: [
    { id: "u-benefit", name: "GTM / OTM 运营收益", category: "GTM", type: "Benefit", values: [0, 4.5, 8.2, 12, 15, 16.8], confidence: "Opportunity", note: "包括全球扩展的效率、关税和代理费收益。" },
    { id: "u-cost", name: "实施与运行成本", category: "Custom", type: "Cost", values: [4.9, 4.1, 3.2, 2.6, 2.2, 2.2], confidence: "To validate", note: "包括扩展实施、集成、内部投入和持续运营。" },
  ] },
];

export function aggregateScenario(scenario: WorkbenchScenario) {
  const realizationRate = numeric(scenario.realizationRate) || 1;
  const costFactor = numeric(scenario.costFactor) || 1;
  const benefits = YEARS.map((_, year) => scenario.drivers.filter((driver) => driver.type === "Benefit").reduce((sum, driver) => sum + numeric(driver.values[year]) * realizationRate, 0));
  const costs = YEARS.map((_, year) => scenario.drivers.filter((driver) => driver.type === "Cost").reduce((sum, driver) => sum + numeric(driver.values[year]) * costFactor, 0));
  return { benefits, costs };
}

export function freshScenario(label: string, index: number): WorkbenchScenario {
  const safeLabel = label.trim() || `Scenario ${index + 1}`;
  return {
    id: id(), label: safeLabel, cn: safeLabel, color: COLORS[index % COLORS.length], rate: 0.12, confidence: 0.5, realizationRate: 1, costFactor: 1, dataSource: "manual",
    note: "请补充情景范围、关键假设与证据来源。",
    drivers: [
      { id: id(), name: "OTM 运输价值驱动", category: "OTM", type: "Benefit", values: [0, 0, 0, 0, 0, 0], confidence: "To validate", note: "例如运费优化、承运商合规、计划效率或资产利用率。" },
      { id: id(), name: "GTM 贸易价值驱动", category: "GTM", type: "Benefit", values: [0, 0, 0, 0, 0, 0], confidence: "To validate", note: "例如自报关、贸易合规、原产地、FTA 或代理费优化。" },
      { id: id(), name: "项目实施与运行成本", category: "Custom", type: "Cost", values: [0, 0, 0, 0, 0, 0], confidence: "Verified", note: "实施、订阅、集成、内部投入、AMS 与持续优化。" },
    ],
  };
}

export function createQuickEstimateScenarios(input: QuickEstimateInputs): WorkbenchScenario[] {
  const opportunity = Math.max(0, (input.logisticsSpend * input.logisticsSavingsRate + input.tradeSpend * input.tradeSavingsRate) * input.coverage);
  const ramp = [0, 0.35, 0.65, 0.85, 1, 1];
  const build = (idSuffix: string, label: string, cn: string, color: string, valueFactor: number, costFactor: number, note: string): WorkbenchScenario => {
    const implementationSpread = input.implementationMonths <= 9 ? [0.72, 0.28, 0, 0, 0, 0] : input.implementationMonths <= 15 ? [0.52, 0.38, 0.10, 0, 0, 0] : [0.38, 0.34, 0.20, 0.08, 0, 0];
    return {
      id: `quick-${idSuffix}`,
      label,
      cn,
      color,
      rate: input.discountRate,
      confidence: 0.6,
      realizationRate: input.realizationRate * valueFactor,
      costFactor,
      dataSource: "manual",
      note,
      drivers: [
        { id: `quick-benefit-${idSuffix}`, name: "OTM / GTM 高层价值机会", category: "Custom", type: "Benefit", values: ramp.map((factor) => opportunity * factor), confidence: "To validate", note: "由运输与贸易相关支出、节省率及可覆盖范围的高层假设推导。" },
        { id: `quick-implementation-${idSuffix}`, name: "实施与变革投入", category: "Custom", type: "Cost", values: implementationSpread.map((factor) => input.implementationCost * factor), confidence: "To validate", note: "按实施周期分摊的一次性投入。" },
        { id: `quick-run-${idSuffix}`, name: "年度运行投入", category: "Custom", type: "Cost", values: [0, input.annualRunCost * 0.5, input.annualRunCost, input.annualRunCost, input.annualRunCost, input.annualRunCost], confidence: "To validate", note: "运行、支持及持续优化成本。" },
      ],
    };
  };
  return [
    build("conservative", "Conservative", "保守", "#FF9F0A", 0.75, 1.12, "快速估算：价值实现较慢、投入压力较高。"),
    build("base", "Base", "基准", "#0A84FF", 1, 1, "快速估算：按输入的高层价值与投入假设。"),
    build("upside", "Upside", "上行", "#64D2FF", 1.25, 0.96, "快速估算：价值实现更快、投入效率更高。"),
  ];
}

export function duplicateScenario(source: WorkbenchScenario, index: number): WorkbenchScenario {
  return { ...JSON.parse(JSON.stringify(source)), id: id(), label: `${source.label} Copy`, cn: `${source.cn} Copy`, color: COLORS[index % COLORS.length], drivers: source.drivers.map((driver) => ({ ...driver, id: id(), name: `${driver.name}` })) };
}

export function saveScenarios(scenarios: WorkbenchScenario[]) { localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios)); }
export function loadScenarios() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    const legacyColors: Record<string, string> = { "#135B44": "#0A84FF", "#C55A11": "#FF9F0A", "#1F4E78": "#64D2FF" };
    return Array.isArray(parsed) && parsed.length ? (parsed as WorkbenchScenario[]).map((scenario) => ({ ...scenario, color: legacyColors[scenario.color] ?? scenario.color, realizationRate: numeric(scenario.realizationRate) || 1, costFactor: numeric(scenario.costFactor) || 1, dataSource: scenario.dataSource ?? "manual" })) : defaultScenarios;
  } catch { return defaultScenarios; }
}

export function exportWorkbook(scenarios: WorkbenchScenario[]) {
  const wb = XLSX.utils.book_new();
  const overview = scenarios.map((scenario) => {
    const totals = aggregateScenario(scenario);
    return { Scenario: scenario.label, "Discount Rate": scenario.rate, "Value Realization Rate": scenario.realizationRate, "Cost Factor": scenario.costFactor, "Evidence Confidence": scenario.confidence, "Data Source": scenario.dataSource, Note: scenario.note, "Total Benefit": totals.benefits.reduce((a, b) => a + b, 0), "Total Cost": totals.costs.reduce((a, b) => a + b, 0) };
  });
  const drivers = scenarios.flatMap((scenario) => scenario.drivers.map((driver) => ({ Scenario: scenario.label, Category: driver.category, Type: driver.type, "Driver Name": driver.name, Confidence: driver.confidence, Note: driver.note, "Discount Rate": scenario.rate, "Value Realization Rate": scenario.realizationRate, "Cost Factor": scenario.costFactor, ...Object.fromEntries(YEARS.map((year, index) => [year, driver.values[index] ?? 0])) })));
  const instructions = [
    { Field: "Drivers sheet", Guidance: "One row per OTM/GTM/custom value driver. Enter annual values in Y0–Y5 using one reporting currency." },
    { Field: "Type", Guidance: "Use Benefit or Cost. Benefits and costs are aggregated into scenario project cash flows." },
    { Field: "Category", Guidance: "Use OTM, GTM, or Custom." },
    { Field: "Discount Rate", Guidance: "Enter as a decimal: 0.12 for 12%. Keep the same rate for all rows in one scenario." },
    { Field: "Value Realization Rate", Guidance: "Multiplier applied to all benefit rows. Enter 1.00 for 100% realization, 0.80 for 80%." },
    { Field: "Cost Factor", Guidance: "Multiplier applied to all cost rows. Enter 1.00 for plan, 1.10 for a 10% overrun." },
    { Field: "Import", Guidance: "Keep the Drivers sheet header row unchanged, then upload this workbook in the Dashboard Studio." },
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(instructions), "Instructions");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(overview), "Scenario Overview");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(drivers), "Drivers");
  XLSX.writeFile(wb, "OTM_GTM_Business_Case.xlsx");
}

const candidate = (columns: string[], aliases: string[]) => columns.find((column) => aliases.some((alias) => column.trim().toLowerCase() === alias.toLowerCase() || column.trim().toLowerCase().includes(alias.toLowerCase())));

function inferMapping(columns: string[]): WorkbookFieldMapping {
  const findYear = (year: string) => candidate(columns, [year, year.replace("Y", "Year "), year.replace("Y", "Year")]);
  return {
    scenario: candidate(columns, ["Scenario", "Scenario Name", "情景"]),
    driverName: candidate(columns, ["Driver Name", "Driver", "Name", "驱动名称"]),
    type: candidate(columns, ["Type", "Driver Type", "类型"]),
    category: candidate(columns, ["Category", "类别"]),
    rate: candidate(columns, ["Discount Rate", "Rate", "折现率"]),
    realizationRate: candidate(columns, ["Value Realization Rate", "Realization Rate", "价值实现率"]),
    costFactor: candidate(columns, ["Cost Factor", "成本系数"]),
    years: Object.fromEntries(YEARS.map((year) => [year, findYear(year)])),
  };
}

export async function inspectWorkbook(file: File, preferredSheet?: string): Promise<WorkbookPreview> {
  const data = await file.arrayBuffer();
  const wb = XLSX.read(data, { type: "array" });
  const sheets = wb.SheetNames.map((name) => {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[name], { defval: "" });
    return { name, rowCount: rows.length, columns: rows.length ? Object.keys(rows[0]) : [] };
  });
  const selectedSheet = preferredSheet && wb.Sheets[preferredSheet]
    ? preferredSheet
    : sheets.find((sheet) => sheet.name.toLowerCase() === "drivers")?.name ?? sheets.find((sheet) => sheet.rowCount > 0)?.name ?? wb.SheetNames[0];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[selectedSheet], { defval: "" });
  const columns = rows.length ? Object.keys(rows[0]) : [];
  if (!rows.length) throw new Error("所选工作表没有可读取的数据行。");
  return { fileName: file.name, sheets, selectedSheet, columns, sampleRows: rows.slice(0, 3), mapping: inferMapping(columns) };
}

export async function importWorkbook(file: File, options?: { sheetName?: string; mapping?: WorkbookFieldMapping }): Promise<WorkbenchScenario[]> {
  const data = await file.arrayBuffer();
  const wb = XLSX.read(data, { type: "array" });
  const name = options?.sheetName && wb.Sheets[options.sheetName] ? options.sheetName : wb.SheetNames.find((sheet) => sheet.toLowerCase() === "drivers") ?? wb.SheetNames[0];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[name], { defval: "" });
  if (!rows.length) throw new Error("找不到可导入的 Drivers 数据行。");
  const mapping = options?.mapping ?? inferMapping(Object.keys(rows[0]));
  const value = (row: Record<string, unknown>, field?: string, fallback?: unknown) => field ? row[field] : fallback;
  const grouped = new Map<string, WorkbenchScenario>();
  rows.forEach((row, rowIndex) => {
    const label = String(value(row, mapping.scenario, row.Scenario || row["Scenario Name"] || "Imported Scenario")).trim() || "Imported Scenario";
    if (!grouped.has(label)) grouped.set(label, { id: id(), label, cn: label, color: COLORS[grouped.size % COLORS.length], rate: numeric(value(row, mapping.rate, row["Discount Rate"])) || 0.12, confidence: numeric(row["Evidence Confidence"]) || 0.6, realizationRate: numeric(value(row, mapping.realizationRate, row["Value Realization Rate"])) || 1, costFactor: numeric(value(row, mapping.costFactor, row["Cost Factor"])) || 1, dataSource: "excel", note: String(row["Scenario Note"] || "由 Excel 导入。"), drivers: [] });
    const scenario = grouped.get(label)!;
    const rawType = String(value(row, mapping.type, row.Type || "Benefit")).toLowerCase();
    const rawCategory = String(value(row, mapping.category, row.Category || "Custom")).toUpperCase();
    scenario.drivers.push({ id: id(), name: String(value(row, mapping.driverName, row["Driver Name"] || row.Name || `Imported Driver ${rowIndex + 1}`)), category: rawCategory === "OTM" || rawCategory === "GTM" ? rawCategory : "Custom", type: rawType === "cost" || rawType === "成本" ? "Cost" : "Benefit", values: YEARS.map((year) => numeric(value(row, mapping.years[year], row[year]))), confidence: String(row.Confidence || "To validate") === "Verified" ? "Verified" : String(row.Confidence || "To validate") === "Opportunity" ? "Opportunity" : "To validate", note: String(row.Note || "") });
  });
  return Array.from(grouped.values()).filter((scenario) => scenario.drivers.length);
}
