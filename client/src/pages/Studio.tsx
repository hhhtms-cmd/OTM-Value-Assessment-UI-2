/**
 * Control Room Ledger — Studio: full-input Business Case workbench.
 * Users can add/edit/delete scenarios, enter OTM/GTM value drivers row by row,
 * search assumptions, import Excel, and export a complete workbook.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  Bar, BarChart, CartesianGrid, Cell, LabelList, Line, LineChart,
  ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  ArrowUpLeft, BadgeCheck, ChevronDown, ChevronRight, CircleAlert, Copy, Download,
  FileSpreadsheet, Gauge, Grid2X2, Info, Landmark, Menu, PanelRightOpen,
  Plus, Search, Trash2, TrendingUp, Upload, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Link } from "wouter";
import { LANGUAGE_OPTIONS, translateText, type Language } from "@/lib/i18n";
import {
  aggregateScenario, defaultScenarios, duplicateScenario, exportWorkbook,
  freshScenario, importWorkbook, loadScenarios, saveScenarios,
  type ValueDriver, type WorkbenchScenario, YEARS,
} from "@/lib/workbench";

const money = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}M`;
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
const num = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);

function irrCalc(flows: number[]) {
  let guess = 0.2;
  for (let i = 0; i < 50; i++) {
    let value = 0; let slope = 0;
    flows.forEach((flow, year) => { value += flow / Math.pow(1 + guess, year); if (year) slope -= year * flow / Math.pow(1 + guess, year + 1); });
    if (Math.abs(slope) < 0.00001) return null;
    const next = guess - value / slope;
    if (!Number.isFinite(next) || next < -0.99 || next > 10) return null;
    if (Math.abs(next - guess) < 0.00001) return next;
    guess = next;
  }
  return null;
}

function computeMetrics(scenario: WorkbenchScenario) {
  const { benefits, costs } = aggregateScenario(scenario);
  const flows = benefits.map((v, i) => v - costs[i]);
  const npv = flows.reduce((sum, flow, i) => sum + flow / Math.pow(1 + scenario.rate, i), 0);
  const totalBenefits = benefits.reduce((a, b) => a + b, 0);
  const totalCosts = costs.reduce((a, b) => a + b, 0);
  let cum = 0; let payback = "N/M";
  flows.some((flow, i) => { cum += flow; if (cum >= 0) { payback = `${i}Y`; return true; } return false; });
  return { benefits, costs, flows, npv, roi: totalCosts ? (totalBenefits - totalCosts) / totalCosts : 0, irr: irrCalc(flows), payback };
}

function TooltipBox({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return <div className="chart-tooltip"><p>{label}</p>{payload.map((item: any) => <span key={item.name}><i style={{ background: item.color }} />{item.name}: {money(item.value)}</span>)}</div>;
}

function NumericInput({ value, onChange, className }: { value: number; onChange: (v: number) => void; className?: string }) {
  const [raw, setRaw] = useState(String(value));
  return <input type="number" step="0.01" className={`studio-num-input ${className ?? ""}`} value={raw} onChange={(e) => { setRaw(e.target.value); const parsed = parseFloat(e.target.value); if (Number.isFinite(parsed)) onChange(parsed); }} onBlur={() => setRaw(String(value))} />;
}

function DriverRow({ driver, onUpdate, onDelete, searchQuery, t }: { driver: ValueDriver; onUpdate: (updated: ValueDriver) => void; onDelete: () => void; searchQuery: string; t: (value: string) => string }) {
  const [expanded, setExpanded] = useState(false);
  const highlight = searchQuery && (driver.name.toLowerCase().includes(searchQuery.toLowerCase()) || driver.note.toLowerCase().includes(searchQuery.toLowerCase()) || driver.category.toLowerCase().includes(searchQuery.toLowerCase()));
  const confidenceClass = driver.confidence === "Verified" ? "chip-good" : driver.confidence === "Opportunity" ? "chip-risk" : "chip-warn";
  return <div className={`driver-row ${highlight ? "driver-highlight" : ""}`}>
    <div className="driver-row-header">
      <button type="button" className="driver-expand" onClick={() => setExpanded(!expanded)}>{expanded ? <ChevronDown /> : <ChevronRight />}</button>
      <div className="driver-row-meta">
        <input className="driver-name-input" value={t(driver.name)} onChange={(e) => onUpdate({ ...driver, name: e.target.value })} placeholder={t("Driver name")} />
        <div className="driver-row-tags">
          <select className="driver-select" value={driver.category} onChange={(e) => onUpdate({ ...driver, category: e.target.value as any })}>
            <option value="OTM">OTM</option><option value="GTM">GTM</option><option value="Custom">Custom</option>
          </select>
          <select className="driver-select" value={driver.type} onChange={(e) => onUpdate({ ...driver, type: e.target.value as any })}>
            <option value="Benefit">Benefit</option><option value="Cost">Cost</option>
          </select>
          <select className="driver-select" value={driver.confidence} onChange={(e) => onUpdate({ ...driver, confidence: e.target.value as any })}>
            <option value="Verified">Verified</option><option value="To validate">To validate</option><option value="Opportunity">Opportunity</option>
          </select>
          <span className={confidenceClass}>{driver.confidence}</span>
        </div>
      </div>
      <div className="driver-row-values">
        {YEARS.map((year, i) => <div key={year} className="driver-cell"><label>{year}</label><NumericInput value={driver.values[i] ?? 0} onChange={(v) => { const updated = [...driver.values]; updated[i] = v; onUpdate({ ...driver, values: updated }); }} /></div>)}
      </div>
      <button type="button" className="driver-delete" onClick={onDelete}><Trash2 /></button>
    </div>
    {expanded && <div className="driver-note-row"><label>{t("Note / Evidence")}</label><input className="driver-note-input" value={t(driver.note)} onChange={(e) => onUpdate({ ...driver, note: e.target.value })} placeholder={t("Evidence source, baseline, owner, or assumption")} /></div>}
  </div>;
}

function ScenarioPanel({ scenario, isActive, onSelect, onUpdate, onDuplicate, onDelete, searchQuery, t }: { scenario: WorkbenchScenario; isActive: boolean; onSelect: () => void; onUpdate: (updated: WorkbenchScenario) => void; onDuplicate: () => void; onDelete: () => void; searchQuery: string; t: (value: string) => string }) {
  const metrics = useMemo(() => computeMetrics(scenario), [scenario]);
  const addDriver = () => {
    const newDriver: ValueDriver = { id: `d-${Date.now()}`, name: "New value driver", category: "GTM", type: "Benefit", values: [0, 0, 0, 0, 0, 0], confidence: "To validate", note: "" };
    onUpdate({ ...scenario, drivers: [...scenario.drivers, newDriver] });
  };
  return <div className={`scenario-panel ${isActive ? "scenario-panel-active" : ""}`}>
    <div className="scenario-panel-header" onClick={onSelect}>
      <div className="scenario-panel-title">
        <i style={{ background: scenario.color }} />
        <div>
          <input className="scenario-label-input" value={t(scenario.label)} onClick={(e) => e.stopPropagation()} onChange={(e) => onUpdate({ ...scenario, label: e.target.value })} />
          <input className="scenario-cn-input" value={t(scenario.cn)} onClick={(e) => e.stopPropagation()} onChange={(e) => onUpdate({ ...scenario, cn: e.target.value })} placeholder={t("Description / CN label")} />
        </div>
      </div>
      <div className="scenario-panel-kpis">
        <div><span>NPV</span><strong style={{ color: metrics.npv >= 0 ? "#1677FF" : "#FF453A" }}>{money(metrics.npv)}</strong></div>
        <div><span>ROI</span><strong>{pct(metrics.roi)}</strong></div>
        <div><span>Payback</span><strong>{metrics.payback}</strong></div>
      </div>
      <div className="scenario-panel-actions">
        <button type="button" title={t("Duplicate")} onClick={(e) => { e.stopPropagation(); onDuplicate(); }}><Copy /></button>
        <button type="button" title={t("Delete")} onClick={(e) => { e.stopPropagation(); onDelete(); }}><Trash2 /></button>
        {isActive ? <ChevronDown /> : <ChevronRight />}
      </div>
    </div>
    {isActive && <div className="scenario-panel-body">
      <div className="scenario-meta-row">
        <div className="meta-field"><label>{t("Discount Rate (%)")}</label><input type="number" step="0.1" min="0" max="50" className="meta-input" value={(scenario.rate * 100).toFixed(1)} onChange={(e) => onUpdate({ ...scenario, rate: num(e.target.value) / 100 })} /></div>
        <div className="meta-field"><label>{t("价值实现率 (%)")}</label><input type="number" step="1" min="0" max="200" className="meta-input" value={(scenario.realizationRate * 100).toFixed(0)} onChange={(e) => onUpdate({ ...scenario, realizationRate: num(e.target.value) / 100 })} /></div>
        <div className="meta-field"><label>{t("项目成本系数 (%)")}</label><input type="number" step="1" min="0" max="200" className="meta-input" value={(scenario.costFactor * 100).toFixed(0)} onChange={(e) => onUpdate({ ...scenario, costFactor: num(e.target.value) / 100 })} /></div>
        <div className="meta-field"><label>{t("Evidence Confidence (%)")}</label><input type="number" step="1" min="0" max="100" className="meta-input" value={(scenario.confidence * 100).toFixed(0)} onChange={(e) => onUpdate({ ...scenario, confidence: num(e.target.value) / 100 })} /></div>
        <div className="meta-field wide"><label>{t("Scope / Assumption Note")}</label><input className="meta-input" value={t(scenario.note)} onChange={(e) => onUpdate({ ...scenario, note: e.target.value })} /></div>
      </div>
      <div className="drivers-table">
        <div className="drivers-table-header"><span>DRIVER</span><span>CATEGORY</span><span>TYPE</span><span>CONFIDENCE</span>{YEARS.map((year) => <span key={year}>{year} ($M)</span>)}<span /></div>
        {scenario.drivers.map((driver) => <DriverRow key={driver.id} driver={driver} searchQuery={searchQuery} t={t} onUpdate={(updated) => onUpdate({ ...scenario, drivers: scenario.drivers.map((d) => d.id === driver.id ? updated : d) })} onDelete={() => onUpdate({ ...scenario, drivers: scenario.drivers.filter((d) => d.id !== driver.id) })} />)}
      </div>
      <button type="button" className="add-driver-btn" onClick={addDriver}><Plus />{t("Add value driver")}</button>
    </div>}
  </div>;
}

export default function Studio() {
  const [scenarios, setScenarios] = useState<WorkbenchScenario[]>(() => loadScenarios());
  const [activeId, setActiveId] = useState<string>(scenarios[0]?.id ?? "");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [language, setLanguage] = useState<Language>(() => { const requested = new URLSearchParams(window.location.search).get("lang"); return LANGUAGE_OPTIONS.some((item) => item.code === requested) ? (requested as Language) : "zh"; });
  const fileRef = useRef<HTMLInputElement>(null);
  const t = useCallback((value: string) => translateText(language, value), [language]);

  const updateScenario = useCallback((updated: WorkbenchScenario) => {
    setScenarios((prev) => { const next = prev.map((s) => s.id === updated.id ? { ...updated, dataSource: "manual" as const } : s); saveScenarios(next); return next; });
  }, []);

  const addScenario = () => {
    const newScenario = freshScenario(t("New Scenario"), scenarios.length);
    setScenarios((prev) => { const next = [...prev, newScenario]; saveScenarios(next); return next; });
    setActiveId(newScenario.id);
  };

  const duplicateScenarioById = (id: string) => {
    const source = scenarios.find((s) => s.id === id);
    if (!source) return;
    const dup = duplicateScenario(source, scenarios.length);
    setScenarios((prev) => { const next = [...prev, dup]; saveScenarios(next); return next; });
    setActiveId(dup.id);
  };

  const deleteScenario = (id: string) => {
    if (scenarios.length <= 1) { toast.error(t("至少保留一个情景。")); return; }
    setScenarios((prev) => { const next = prev.filter((s) => s.id !== id); saveScenarios(next); if (activeId === id) setActiveId(next[0]?.id ?? ""); return next; });
  };

  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    nodes.forEach((node) => {
      const stored = node as Text & { sourceText?: string };
      if (!stored.sourceText) stored.sourceText = node.nodeValue ?? "";
      if (stored.sourceText.trim()) node.nodeValue = translateText(language, stored.sourceText);
    });
  });

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    try {
      const imported = await importWorkbook(file);
      setScenarios((prev) => { const next = [...prev, ...imported]; saveScenarios(next); return next; });
      setActiveId(imported[0]?.id ?? scenarios[0]?.id);
      toast.success(`${t("已导入")}${imported.length}${t("个情景，")}${imported.reduce((sum, s) => sum + s.drivers.length, 0)}${t("个驱动。")}`);
    } catch (err: any) { toast.error(t(err.message ?? "导入失败，请检查文件格式。")); }
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleExport = () => { exportWorkbook(scenarios); toast.success(t("Business Case 工作簿已导出。")); };
  const handleReset = () => { setScenarios(defaultScenarios); saveScenarios(defaultScenarios); setActiveId(defaultScenarios[0].id); toast.message(t("已恢复默认示例情景。")); };
  const handleCopy = async () => {
    const active = scenarios.find((s) => s.id === activeId);
    if (!active) return;
    const metrics = computeMetrics(active);
    const text = `OTM/GTM ${active.label} | NPV ${money(metrics.npv)} | ROI ${pct(metrics.roi)} | Payback ${metrics.payback}`;
    await navigator.clipboard?.writeText(text);
    toast.success(t("摘要已复制"));
  };

  const scenarioBars = useMemo(() => scenarios.map((scenario) => { const metrics = computeMetrics(scenario); return { name: scenario.label, npv: metrics.npv, color: scenario.color }; }), [scenarios]);
  const activeScenario = scenarios.find((s) => s.id === activeId) ?? scenarios[0];
  const activeMetrics = useMemo(() => activeScenario ? computeMetrics(activeScenario) : null, [activeScenario]);
  const flowData = activeMetrics ? YEARS.map((year, i) => ({ year, Benefits: activeMetrics.benefits[i], Costs: -activeMetrics.costs[i], "Net FCF": activeMetrics.flows[i] })) : [];
  const isPositive = (activeMetrics?.npv ?? 0) >= 0;
  const investmentHeadline = isPositive ? "投资价值已量化" : "投资判断需重构";
  const scroll = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobileMenu(false); };
  const nav = [["executive", "决策摘要", Landmark], ["scenarios", "情景工作台", PanelRightOpen], ["cashflow", "现金流", TrendingUp], ["sensitivity", "敏感性", Grid2X2]] as const;
  const rates = [0.06, 0.1, 0.14, 0.18, 0.22]; const factors = [0.6, 0.8, 1, 1.2, 1.4];
  const grid = activeMetrics ? factors.map((factor) => rates.map((r) => activeMetrics.flows.reduce((sum, flow, i) => sum + ((activeMetrics.benefits[i] * factor - activeMetrics.costs[i]) / Math.pow(1 + r, i)), 0))) : [];

  return <div className="dashboard-shell">
    <div className="paper-grid" />
    <div className="app-frame">
      <aside className="ledger-rail" style={{ background: "#1d1d1f" }}>
        <div className="brand"><img src="/manus-storage/titanium-signal-mark_a5738be7.png" alt="Value Command Center" /><div><b>Value Command Center</b><span>OTM / GTM MODEL WORKSPACE</span></div></div>
        <div className="project-copy"><span>模型工作区</span><h2>Business Case<br />Model Workspace</h2><p>自由录入 · 多情景 · 实时计算</p></div>
        <div className="scenario-list"><div className="rail-label"><span>情景</span><code>{scenarios.length} cases</code></div>{scenarios.map((scenario) => <button key={scenario.id} type="button" onClick={() => setActiveId(scenario.id)} className={activeId === scenario.id ? "scenario-active" : ""}><i style={{ background: scenario.color }} /><div><b>{scenario.label}</b><span>{scenario.cn}</span></div>{activeId === scenario.id && <ChevronRight />}</button>)}<button type="button" className="add-scenario-btn" onClick={addScenario}><Plus />新增情景</button></div>
        <nav>{nav.map(([id, label, Icon]) => <button key={id} type="button" onClick={() => scroll(id)}><Icon />{label}</button>)}</nav>
        <footer><span><i />数据本地存储</span><p>所有数据保存在浏览器本地，不上传至服务器。</p></footer>
      </aside>
      <main>
        <header className="topbar">
          <div className="title-block"><Button variant="outline" size="icon" className="menu-trigger" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</Button><div><p>BUSINESS CASE STUDIO <i /> <code>v2.0</code></p><h1><span>{investmentHeadline}</span><span>OTM / GTM Business Case</span></h1><Link className="classic-command-link" href={`/?lang=${language}`}><ArrowUpLeft />{t("极简价值判断")}</Link></div></div>
          <div className="top-actions">
            <div className="search-bar"><Search /><input placeholder={translateText(language, "搜索驱动、假设或证据...")} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />{searchQuery && <button type="button" onClick={() => setSearchQuery("")}><X /></button>}</div>
            <label className="language-picker"><span className="sr-only">Language</span><select value={language} onChange={(e) => setLanguage(e.target.value as Language)} aria-label="Language selector">{LANGUAGE_OPTIONS.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select></label>
            <Button variant="outline" className="copy-button" onClick={handleCopy}><Copy />摘要</Button>
            <Button variant="outline" className="copy-button" onClick={() => fileRef.current?.click()}><Upload />导入</Button>
            <Button className="adjust-button" onClick={handleExport}><Download />导出 Excel</Button>
            <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" style={{ display: "none" }} onChange={handleImport} />
          </div>
        </header>
        {mobileMenu && <div className="mobile-nav">{nav.map(([id, label, Icon]) => <button type="button" key={id} onClick={() => scroll(id)}><Icon />{label}</button>)}</div>}

        <section id="executive" className="section executive">
          <div className="decision-strip">
            <div className={isPositive ? "decision-icon success" : "decision-icon danger"}>{isPositive ? <BadgeCheck /> : <CircleAlert />}</div>
            <div><p>决策判断 · {activeScenario?.label}</p><h2 className={isPositive ? "positive" : "negative"}>{isPositive ? "当前情景创造价值" : "当前情景未达投资门槛"}</h2><span>{activeScenario?.note}</span></div>
            <div className="evidence"><p>情景数量</p><b>{scenarios.length}</b><em className="chip-good">{scenarios.length} cases</em></div>
          </div>
          <div className="metric-grid">
            <div className="metric-card metric-strong"><div className="flex items-start justify-between gap-2"><p>税后 NPV</p><span className="chip-on-dark">{activeMetrics?.npv && activeMetrics.npv >= 0 ? "正" : "负"}</span></div><strong>{activeMetrics ? money(activeMetrics.npv) : "—"}</strong><small>折现率 {pct(activeScenario?.rate ?? 0)} · Year 0–5</small><b /></div>
            <div className="metric-card"><div className="flex items-start justify-between gap-2"><p>名义 ROI</p><span className="chip-good">已计算</span></div><strong>{activeMetrics ? pct(activeMetrics.roi) : "—"}</strong><small>累计税后收益 / 累计税后成本</small></div>
            <div className="metric-card"><div className="flex items-start justify-between gap-2"><p>内部收益率</p><span className="chip-warn">需验证</span></div><strong>{activeMetrics?.irr !== null && activeMetrics?.irr !== undefined ? pct(activeMetrics.irr) : "N/M"}</strong><small>项目自由现金流 IRR</small></div>
            <div className="metric-card"><div className="flex items-start justify-between gap-2"><p>离散回收期</p><span className="chip-warn">需验证</span></div><strong>{activeMetrics?.payback ?? "—"}</strong><small>Year 5 FCF {activeMetrics ? money(activeMetrics.flows[5]) : "—"}</small></div>
          </div>
          <div className="exec-grid">
            <article className="panel"><div className="panel-heading"><div><p>SCENARIO BOUNDARY</p><h3>全情景 NPV 边界</h3><span>所有情景的 NPV 对比，Base 为承诺口径。</span></div></div><div className="chart tall"><ResponsiveContainer><BarChart data={scenarioBars} margin={{ top: 24, right: 8, left: -12 }} barSize={Math.max(24, Math.min(54, 180 / Math.max(scenarioBars.length, 1)))}><CartesianGrid vertical={false} stroke="#E7E2D7" /><XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#66736B", fontSize: 10, fontWeight: 600 }} /><YAxis tickFormatter={(v) => `$${v.toFixed(0)}M`} tickLine={false} axisLine={false} tick={{ fill: "#849087", fontSize: 10 }} /><ReferenceLine y={0} stroke="#9A968A" /><Tooltip content={<TooltipBox />} /><Bar dataKey="npv" name="NPV" radius={[3, 3, 0, 0]} isAnimationActive={false}>{scenarioBars.map((d) => <Cell key={d.name} fill={d.color} />)}<LabelList dataKey="npv" position="top" formatter={(v: number) => money(v)} fill="#3E4B43" fontSize={10} /></Bar></BarChart></ResponsiveContainer></div></article>
            <article className="panel"><div className="panel-heading"><div><p>CASH FLOW RAMP</p><h3>现金流爬坡</h3><span>当前情景：{activeScenario?.label}</span></div></div><div className="chart tall"><ResponsiveContainer><LineChart data={flowData} margin={{ top: 12, right: 8, left: -10 }}><CartesianGrid vertical={false} stroke="#DADBE0" /><XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fill: "#77787D", fontSize: 11 }} /><YAxis tickFormatter={(v) => `$${v}M`} tickLine={false} axisLine={false} tick={{ fill: "#8A8B91", fontSize: 10 }} /><Tooltip content={<TooltipBox />} /><ReferenceLine y={0} stroke="#A4A5AA" /><Line type="monotone" dataKey="Benefits" stroke="#0A84FF" strokeWidth={2.5} dot={{ r: 3, fill: "#0A84FF" }} isAnimationActive={false} /><Line type="monotone" dataKey="Costs" stroke="#FF453A" strokeWidth={2} strokeDasharray="4 3" isAnimationActive={false} /><Line type="monotone" dataKey="Net FCF" stroke="#5E5CE6" strokeWidth={2.5} dot={{ r: 3, fill: "#5E5CE6" }} isAnimationActive={false} /></LineChart></ResponsiveContainer></div></article>
          </div>
        </section>

        <section id="scenarios" className="section">
          <div className="section-header"><div><p>SCENARIO WORKBENCH</p><h2>情景与价值驱动录入</h2></div><div className="section-header-actions"><button type="button" onClick={addScenario}><Plus />新增情景</button><button type="button" onClick={handleReset}><Info />恢复示例</button></div></div>
          {searchQuery && <div className="search-status"><Search />搜索：<b>{searchQuery}</b> — 匹配项已高亮显示</div>}
          <div className="scenarios-list">{scenarios.map((scenario) => <ScenarioPanel key={scenario.id} scenario={scenario} isActive={activeId === scenario.id || Boolean(searchQuery)} onSelect={() => setActiveId(scenario.id)} onUpdate={updateScenario} onDuplicate={() => duplicateScenarioById(scenario.id)} onDelete={() => deleteScenario(scenario.id)} searchQuery={searchQuery} t={t} />)}</div>
        </section>

        <section id="cashflow" className="section">
          <div className="section-header"><div><p>TIME TO VALUE</p><h2>现金流爬坡与实施压力</h2></div><span><Info />收益与成本均为税后、风险调整后的项目现金流</span></div>
          <div className="cash-grid"><article className="panel"><div className="chart cash"><ResponsiveContainer><LineChart data={flowData} margin={{ top: 12, right: 8, left: -10 }}><defs><linearGradient id="benefit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A84FF" stopOpacity={0.28} /><stop offset="100%" stopColor="#0A84FF" stopOpacity={0.02} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#DADBE0" /><XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fill: "#77787D", fontSize: 11, fontWeight: 600 }} /><YAxis tickFormatter={(v) => `$${v}M`} tickLine={false} axisLine={false} tick={{ fill: "#8A8B91", fontSize: 10 }} /><Tooltip content={<TooltipBox />} /><ReferenceLine y={0} stroke="#A4A5AA" /><Line type="monotone" dataKey="Benefits" stroke="#0A84FF" strokeWidth={2.5} dot={{ r: 3, fill: "#0A84FF" }} isAnimationActive={false} /><Line type="monotone" dataKey="Costs" stroke="#FF453A" strokeWidth={2} strokeDasharray="4 3" isAnimationActive={false} /><Line type="monotone" dataKey="Net FCF" stroke="#5E5CE6" strokeWidth={2.5} dot={{ r: 3, fill: "#5E5CE6" }} isAnimationActive={false} /></LineChart></ResponsiveContainer></div></article><article className="panel reading"><p>FUNDING PROFILE</p><h3>现金流读数</h3>{activeMetrics && <><div><span>Year 0 投入</span><b className="negative">{money(-activeMetrics.flows[0])}</b></div><div><span>Year 1 净现金流</span><b className={activeMetrics.flows[1] >= 0 ? "positive" : "negative"}>{money(activeMetrics.flows[1])}</b></div><div><span>Year 5 稳态 FCF</span><b className="positive">{money(activeMetrics.flows[5])}</b></div><div><span>月度成本延迟</span><b>{money(activeMetrics.flows[5] / 12)}</b></div></>}<aside>如上线延后，建议将月度成本延迟与变革/数据依赖并列进入 Steering Committee 决策。</aside></article></div>
        </section>

        <section id="sensitivity" className="section">
          <div className="section-header"><div><p>RESILIENCE TEST</p><h2>NPV 敏感性与风险边界</h2></div><span>纵轴：价值实现率 · 横轴：折现率</span></div>
          <article className="panel sensitivity"><div className="table-wrap"><table><thead><tr><th>实现率 / 折现率</th>{rates.map((r) => <th key={r}>{pct(r)}</th>)}</tr></thead><tbody>{grid.map((row, y) => <tr key={factors[y]}><th>{pct(factors[y])}</th>{row.map((v, x) => { const positive = v >= 0; const alpha = positive ? Math.min(0.72, 0.12 + Math.max(v, 0) / 35) : Math.min(0.68, 0.15 + Math.abs(v) / 28); const base = factors[y] === 1 && Math.abs(rates[x] - (activeScenario?.rate ?? 0.12)) < 0.025; return <td key={rates[x]} className={base ? "base-cell" : ""} style={{ background: positive ? `rgba(0,113,227,${alpha})` : `rgba(255,69,58,${alpha})`, color: positive ? "#064B91" : "#8A3826" }}>{money(v)}</td>; })}</tr>)}</tbody></table></div><footer><span><i className="good" />稳健价值区</span><span><i className="bad" />价值受损区</span><b>金框：当前情景假设</b></footer></article>
        </section>
      </main>
    </div>
  </div>;
}
