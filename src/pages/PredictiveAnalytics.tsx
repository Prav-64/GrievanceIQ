import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  Sparkles,
  TrendingUp,
  ShieldAlert,
  Calendar,
  Sliders,
  AlertTriangle,
  Activity,
  CheckCircle2,
  Zap,
  Clock,
  Layers,
  ArrowUpRight,
  Calculator,
  UserCheck,
  Brain,
  Building2,
  FileSpreadsheet,
  Shuffle,
  Shield,
  Tag,
  Search,
  Flame,
  ArrowRight,
  Info,
  MapPin,
} from 'lucide-react';
import {
  ML_DATASET_OVERVIEW,
  ML_DEPARTMENTS_ANALYSIS,
  SMART_MISROUTING_ANALYSIS,
  SEASONAL_SURGES,
  PREDICTIVE_FORECAST,
  GRIEVANCE_VOLUME_TREND,
  FEEDBACK_QUOTES,
  SENTIMENT_KEYWORDS_DATA,
} from '../data/mockData';
import { MLDatasetSample } from '../types';
import { AppLanguage, TRANSLATIONS } from '../utils/translations';

interface PredictiveAnalyticsProps {
  language?: AppLanguage;
}

export const PredictiveAnalytics: React.FC<PredictiveAnalyticsProps> = ({ language = 'en' }) => {
  const t = TRANSLATIONS[language];

  // Active AI Engine Tab
  const [activeEngine, setActiveEngine] = useState<'surge_forecasting' | 'priority_scoring'>('surge_forecasting');

  // Selected Department for Engine 1
  const [selectedDeptCode, setSelectedDeptCode] = useState<string>('ALL');

  // Interactive Live Priority Score Simulator State (Engine 2)
  const [simU, setSimU] = useState<number>(0.87);
  const [simE, setSimE] = useState<number>(0.85);
  const [simS, setSimS] = useState<number>(0.72);
  const [selectedCasePreset, setSelectedCasePreset] = useState<string>('CMP00001418');

  // Time Horizon for Forecast Chart
  const [timeHorizon, setTimeHorizon] = useState<'30d' | '90d' | '6m' | '1y'>('6m');

  // What-If Policy Simulation Sliders (Engine 1)
  const [staffChangePct, setStaffChangePct] = useState<number>(0);
  const [inflowSurgePct, setInflowSurgePct] = useState<number>(0);
  const [automationRatePct, setAutomationRatePct] = useState<number>(25);

  // Search filter for 20k dataset sample cases
  const [datasetSearchQuery, setDatasetSearchQuery] = useState<string>('');

  // Calculate live Priority Score: 0.50*U + 0.35*E + 0.15*S
  const calculatedPriorityScore = useMemo(() => {
    const score = 0.5 * simU + 0.35 * simE + 0.15 * simS;
    return Number(score.toFixed(3));
  }, [simU, simE, simS]);

  // Priority classification status
  const priorityStatusDetails = useMemo(() => {
    if (calculatedPriorityScore > 0.9) {
      return {
        label: 'Very High / Critical',
        color: 'text-rose-700 bg-rose-50 border-rose-200',
        badge: 'bg-rose-600 text-white',
        dispatchTimeline: 'Same-Day Action (Immediate 4-hour SLA)',
        directive: 'Route directly to Special Taskforce Nodal Officer. Notify Department Secretary.',
      };
    }
    if (calculatedPriorityScore > 0.7) {
      return {
        label: 'High Priority',
        color: 'text-amber-700 bg-amber-50 border-amber-200',
        badge: 'bg-amber-600 text-white',
        dispatchTimeline: 'Action within 24–48 Hours',
        directive: 'Auto-assign to specialized line engineer with low active ticket queue.',
      };
    }
    if (calculatedPriorityScore > 0.4) {
      return {
        label: 'Medium Priority',
        color: 'text-blue-700 bg-blue-50 border-blue-200',
        badge: 'bg-blue-600 text-white',
        dispatchTimeline: 'Standard Charter SLA (7–15 Days)',
        directive: 'Enqueue in standard departmental resolution workflow with automated tracking.',
      };
    }
    return {
      label: 'Low Priority',
      color: 'text-slate-700 bg-slate-100 border-slate-200',
      badge: 'bg-slate-700 text-white',
      dispatchTimeline: 'Routine Verification (21 Days)',
      directive: 'Batch process during routine regional administrative verification cycles.',
    };
  }, [calculatedPriorityScore]);

  // Collect all 20k dataset sample cases
  const allDatasetSamples = useMemo(() => {
    const list: MLDatasetSample[] = [];
    Object.values(ML_DEPARTMENTS_ANALYSIS).forEach((dept) => {
      list.push(...dept.sampleRecords);
    });
    return list;
  }, []);

  // Filtered dataset sample list
  const filteredDatasetSamples = useMemo(() => {
    if (!datasetSearchQuery.trim()) return allDatasetSamples;
    const q = datasetSearchQuery.toLowerCase();
    return allDatasetSamples.filter(
      (item) =>
        item.complaintId.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.specificLocation.toLowerCase().includes(q) ||
        item.complaintText.toLowerCase().includes(q)
    );
  }, [allDatasetSamples, datasetSearchQuery]);

  // Load preset sample into simulator
  const handleLoadPreset = (sample: MLDatasetSample) => {
    setSelectedCasePreset(sample.complaintId);
    setSimU(sample.uTemporalUrgency);
    setSimE(sample.eSpatialDensity);
    setSimS(sample.sSentimentSeverity);
  };

  // Department Monthly Trend Data (Jan 2023 - Aug 2026) for Multi-Year Visualizer
  const departmentTrendChartData = useMemo(() => {
    if (selectedDeptCode === 'ALL') {
      // Aggregated across all 4 departments
      const months = ML_DEPARTMENTS_ANALYSIS.DOSEL.monthlyTrends.map((t) => t.month);
      return months.map((m) => {
        const dDosel = ML_DEPARTMENTS_ANALYSIS.DOSEL.monthlyTrends.find((x) => x.month === m)?.count || 0;
        const dMorth = ML_DEPARTMENTS_ANALYSIS.MORTH.monthlyTrends.find((x) => x.month === m)?.count || 0;
        const dDotel = ML_DEPARTMENTS_ANALYSIS.DOTEL.monthlyTrends.find((x) => x.month === m)?.count || 0;
        const dDeabd = ML_DEPARTMENTS_ANALYSIS.DEABD.monthlyTrends.find((x) => x.month === m)?.count || 0;
        return {
          month: m,
          DOSEL: dDosel,
          MORTH: dMorth,
          DOTEL: dDotel,
          DEABD: dDeabd,
          Total: dDosel + dMorth + dDotel + dDeabd,
        };
      });
    }

    const dept = ML_DEPARTMENTS_ANALYSIS[selectedDeptCode];
    if (!dept) return [];
    return dept.monthlyTrends.map((item) => ({
      month: item.month,
      count: item.count,
      isPeak: item.isPeak,
      eventNote: item.eventNote,
    }));
  }, [selectedDeptCode]);

  // Forecast Horizon dataset
  const horizonData = useMemo(() => {
    if (timeHorizon === '30d') return PREDICTIVE_FORECAST.slice(0, 2);
    if (timeHorizon === '90d') return PREDICTIVE_FORECAST.slice(0, 3);
    if (timeHorizon === '6m') return PREDICTIVE_FORECAST;
    return [
      ...PREDICTIVE_FORECAST,
      { month: 'Mar 27', predicted: 24200, lowerBound: 21500, upperBound: 27000 },
      { month: 'Apr 27', predicted: 25800, lowerBound: 22800, upperBound: 28900 },
    ];
  }, [timeHorizon]);

  // Computed scenario outcomes
  const baseBreachRate = 4.2;
  const simulatedBreachRate = Math.max(
    1.2,
    Number((baseBreachRate - staffChangePct * 0.25 + inflowSurgePct * 0.35 - (automationRatePct - 25) * 0.15).toFixed(1))
  );
  const simulatedAvgLatency = Math.max(
    2.5,
    Number((6.2 - staffChangePct * 0.08 + inflowSurgePct * 0.1 - (automationRatePct - 25) * 0.05).toFixed(1))
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Top Banner with Dual-Engine Selector */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#15803d] text-white text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Brain size={13} className="text-amber-300" />
              CPGRAMS Intelligence Core
            </span>
            <span className="text-xs text-slate-500 font-mono">
              20,000 Records • 4 Key Ministries (DOSEL, DOTEL, DEABD, MORTH)
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            Dual-Engine ML Analytics & Dynamic NLP Dispatch
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-3xl">
            Trained on 20,000 noise-reduced records (2023–2026). Combines Predictive Surge & Anomaly Forecasting with Tri-Factor U-S-E Priority Scoring and Smart Dynamic NLP Misrouting.
          </p>
        </div>

        {/* Dual Engine Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 shrink-0 text-xs">
          <button
            type="button"
            onClick={() => setActiveEngine('surge_forecasting')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeEngine === 'surge_forecasting'
                ? 'bg-[#15803d] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp size={14} className={activeEngine === 'surge_forecasting' ? 'text-white' : 'text-[#15803d]'} />
            <span>AI Model 1: Surge & Anomaly</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveEngine('priority_scoring')}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeEngine === 'priority_scoring'
                ? 'bg-[#15803d] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator size={14} className={activeEngine === 'priority_scoring' ? 'text-white' : 'text-amber-600'} />
            <span>AI Model 2: Priority & Routing</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ENGINE 1: PREDICTIVE SURGE, ANOMALY & WORKLOAD FORECASTING ENGINE */}
      {/* ========================================================================= */}
      {activeEngine === 'surge_forecasting' && (
        <div className="space-y-6">
          {/* Top 4 Performance Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-slate-500">20,000 Dataset Records</span>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                  <FileSpreadsheet size={16} />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-extrabold text-slate-900 font-mono">20,000</div>
                <p className="text-[11px] text-slate-500 mt-0.5">5,000 Cases Per Department (44 Mo.)</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-slate-500">Surge Prediction Precision</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Sparkles size={16} />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-extrabold text-slate-900 font-mono">94.8%</div>
                <p className="text-[11px] text-slate-500 mt-0.5">Mean Abs. Error: ±2.8%</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-slate-500">Upcoming Seasonal Peak</span>
                <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center">
                  <Flame size={16} />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-extrabold text-slate-900">MORTH & DOSEL</div>
                <p className="text-[11px] text-slate-500 mt-0.5">+34% Monsoon & Exam Redressal</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-slate-500">Proactive Staff Rebalancing</span>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
                  <UserCheck size={16} />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-extrabold text-slate-900 font-mono">38 Officers</div>
                <p className="text-[11px] text-slate-500 mt-0.5">Recommended Reallocation</p>
              </div>
            </div>
          </div>

          {/* Department Selector + 44-Month Temporal Grievance Volume Trend Chart */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp size={16} className="text-slate-800" />
                  Monthly Grievance Frequency Trajectory (Jan 2023 – Aug 2026)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Reproducing 44-month temporal analysis from the 20,000 dataset. Select a department to inspect seasonal surge cycles.
                </p>
              </div>

              {/* Department Filter Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedDeptCode('ALL')}
                  className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-all ${
                    selectedDeptCode === 'ALL'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All 4 Ministries
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDeptCode('DOSEL')}
                  className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-all ${
                    selectedDeptCode === 'DOSEL'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  DOSEL (Education)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDeptCode('MORTH')}
                  className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-all ${
                    selectedDeptCode === 'MORTH'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  MORTH (Highways)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDeptCode('DOTEL')}
                  className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-all ${
                    selectedDeptCode === 'DOTEL'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  DOTEL (Telecom)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDeptCode('DEABD')}
                  className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-all ${
                    selectedDeptCode === 'DEABD'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  DEABD (Banking)
                </button>
              </div>
            </div>

            {/* Department Context Card if specific department is selected */}
            {selectedDeptCode !== 'ALL' && ML_DEPARTMENTS_ANALYSIS[selectedDeptCode] && (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Department</span>
                  <p className="font-bold text-slate-900">{ML_DEPARTMENTS_ANALYSIS[selectedDeptCode].deptName}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Seasonal Surge Window</span>
                  <p className="font-bold text-rose-700">{ML_DEPARTMENTS_ANALYSIS[selectedDeptCode].seasonalSurgeMonth}</p>
                </div>
                <div className="md:col-span-2">
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Surge Root Cause</span>
                  <p className="text-slate-700 leading-tight">{ML_DEPARTMENTS_ANALYSIS[selectedDeptCode].surgeRootCause}</p>
                </div>
              </div>
            )}

            {/* Monthly Trend Chart */}
            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                {selectedDeptCode === 'ALL' ? (
                  <LineChart data={departmentTrendChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderRadius: '12px',
                        border: 'none',
                        color: '#fff',
                        fontSize: '11px',
                      }}
                    />
                    <Line type="monotone" dataKey="DOSEL" stroke="#2563eb" strokeWidth={2} name="DOSEL (School Ed.)" dot={false} />
                    <Line type="monotone" dataKey="MORTH" stroke="#e11d48" strokeWidth={2} name="MORTH (Highways)" dot={false} />
                    <Line type="monotone" dataKey="DOTEL" stroke="#d97706" strokeWidth={2} name="DOTEL (Telecom)" dot={false} />
                    <Line type="monotone" dataKey="DEABD" stroke="#059669" strokeWidth={2} name="DEABD (Banking)" dot={false} />
                  </LineChart>
                ) : (
                  <AreaChart data={departmentTrendChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="deptGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0f172a" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#0f172a" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderRadius: '12px',
                        border: 'none',
                        color: '#fff',
                        fontSize: '11px',
                      }}
                      formatter={(val: any) => [`${val} Grievances`, 'Monthly Volume']}
                    />
                    <Area type="monotone" dataKey="count" stroke="#0f172a" strokeWidth={2.5} fill="url(#deptGradient)" name="Complaints" />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Predictive Staff Rebalancing Matrix (Surge Pre-emption) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
                  <UserCheck size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Staff Reallocation Matrix for Upcoming Seasonal Surges
                  </h3>
                  <p className="text-xs text-slate-500">
                    Proactively shifts nodal officers from low-surge departments to high-surge departments before backlogs escalate.
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                AI Optimization Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-rose-900">MORTH (Highways)</span>
                  <span className="text-[10px] font-mono font-bold bg-rose-200 text-rose-900 px-2 py-0.5 rounded">+18 Officers Needed</span>
                </div>
                <p className="text-slate-600">Surge driver: Monsoon road erosion & highway expansion land compensation disputes.</p>
                <div className="text-[11px] font-semibold text-rose-800">Source: Reallocate 10 from DoT + 8 from DoCA</div>
              </div>

              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-amber-900">DOSEL (Education)</span>
                  <span className="text-[10px] font-mono font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded">+12 Officers Needed</span>
                </div>
                <p className="text-slate-600">Surge driver: Summer board exam re-evaluations & university admission verification queues.</p>
                <div className="text-[11px] font-semibold text-amber-800">Source: Reallocate 12 from Postal & Telecommunications</div>
              </div>

              <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-blue-900">DEABD (Banking)</span>
                  <span className="text-[10px] font-mono font-bold bg-blue-200 text-blue-900 px-2 py-0.5 rounded">+8 Officers Needed</span>
                </div>
                <p className="text-slate-600">Surge driver: Kharif crop loan disbursement & senior citizen Jeevan Pramaan renewal.</p>
                <div className="text-[11px] font-semibold text-blue-800">Source: Reallocate 8 from Urban Local Bodies</div>
              </div>

              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-emerald-900">DOTEL (Telecom)</span>
                  <span className="text-[10px] font-mono font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded">Steady Capacity</span>
                </div>
                <p className="text-slate-600">Off-peak period: Automated OLT diagnostics currently resolving 68% of routine speed complaints.</p>
                <div className="text-[11px] font-semibold text-emerald-800">Capacity released to support MORTH & DOSEL</div>
              </div>
            </div>
          </div>

          {/* Seasonal Surges & Live Anomaly Outliers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Calendar size={16} className="text-slate-700" />
                  Cyclical Seasonal Surges in 20,000 Dataset
                </h3>
              </div>
              <p className="text-xs text-slate-500">
                Identified recurring temporal patterns across 44 months of empirical CPGRAMS data.
              </p>

              <div className="space-y-2.5 pt-1">
                {SEASONAL_SURGES.map((surge) => (
                  <div key={surge.season} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{surge.season} ({surge.months})</span>
                      <span className="font-mono font-bold text-slate-800 bg-slate-200/80 px-2 py-0.5 rounded text-[10px]">
                        {surge.surgePercentage}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Category: {surge.category}</p>
                    <div className="p-2 bg-white rounded text-[11px] text-slate-700 border border-slate-200/60">
                      <strong>Mitigation Directive:</strong> {surge.actionMitigation}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle size={16} className="text-slate-700" />
                  Statistical Anomaly Radar (Z-Score &gt; 3.0)
                </h3>
                <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-full">
                  3 Active Anomalies
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Spikes in specific categories or districts deviating significantly from moving baseline.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">Pune HPO • DOSEL Exam Results</span>
                    <span className="font-mono font-bold text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded text-[10px]">+380% Deviation</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Scorecard subject code mismatch complaints surging following statewide entrance exam answer key release.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">Delhi-Gurugram Corridor • MORTH Road Craters</span>
                    <span className="font-mono font-bold text-amber-800 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded text-[10px]">+290% Deviation</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Consecutive heavy rain events creating multiple highway surface craters near key expressway exits.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">Noida Sector 62 • DOTEL Call Drops</span>
                    <span className="font-mono font-bold text-slate-800 bg-slate-200 px-2 py-0.5 rounded text-[10px]">+165% Deviation</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Municipal road excavation severed major telecom optical fiber ring feed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ENGINE 2: TRI-FACTOR U-S-E PRIORITY SCORING & SMART DYNAMIC NLP MISROUTING */}
      {/* ========================================================================= */}
      {activeEngine === 'priority_scoring' && (
        <div className="space-y-6">
          {/* Priority Scoring Formula Explainer & Live Simulator */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
            <div className="pb-3 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Tri-Factor ML Formulation
                  </span>
                  <span className="text-xs text-slate-500 font-mono">0.50*U + 0.35*E + 0.15*S</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Interactive Live Priority Score Calculator & Triage Feedback
                </h3>
                <p className="text-xs text-slate-500">
                  Scores grievances on 3 fundamental dimensions: Temporal Urgency (U), Spatial Density / Area Resources (E), and Public Sentiment Severity (S).
                </p>
              </div>

              {/* Sample Presets Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600 shrink-0">Dataset Case Presets:</span>
                <select
                  value={selectedCasePreset}
                  onChange={(e) => {
                    const sample = allDatasetSamples.find((s) => s.complaintId === e.target.value);
                    if (sample) handleLoadPreset(sample);
                  }}
                  className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10 cursor-pointer"
                >
                  {allDatasetSamples.map((sample) => (
                    <option key={sample.complaintId} value={sample.complaintId}>
                      {sample.complaintId} ({sample.department} - {sample.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Formula Breakdown Banner */}
            <div className="bg-slate-900 text-white p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-sm shrink-0">
                  Σ
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Mathematical Model</span>
                  <span className="text-amber-300 font-bold text-sm">
                    Priority Score = 0.50·U + 0.35·E + 0.15·S
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-300 border-t md:border-t-0 md:border-l border-slate-700 pt-2 md:pt-0 md:pl-4">
                <span><strong>U:</strong> Urgency (50%)</span>
                <span><strong>E:</strong> Spatial Density (35%)</span>
                <span><strong>S:</strong> Sentiment (15%)</span>
              </div>
            </div>

            {/* Interactive Sliders & Live Output Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 7-col: 3 Interactive Sliders */}
              <div className="lg:col-span-7 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
                {/* Slider 1: U_Temporal_Urgency */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock size={14} className="text-blue-600" />
                      1. Temporal Urgency (U) — Weight 50%
                    </span>
                    <span className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-900">
                      {simU.toFixed(3)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.00"
                    max="1.00"
                    step="0.01"
                    value={simU}
                    onChange={(e) => setSimU(parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Routine (0.00)</span>
                    <span>Moderate Escalation (0.50)</span>
                    <span>Critical Emergency (1.00)</span>
                  </div>
                </div>

                {/* Slider 2: E_Spatial_Density */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <MapPin size={14} className="text-purple-600" />
                      2. Spatial Density / Area Resources (E) — Weight 35%
                    </span>
                    <span className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-900">
                      {simE.toFixed(3)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.00"
                    max="1.00"
                    step="0.01"
                    value={simE}
                    onChange={(e) => setSimE(parseFloat(e.target.value))}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Sparse / Rural (0.00)</span>
                    <span>Suburban Node (0.50)</span>
                    <span>High-Density Hotspot (1.00)</span>
                  </div>
                </div>

                {/* Slider 3: S_Sentiment_Severity */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Flame size={14} className="text-rose-600" />
                      3. Public Sentiment Severity (S) — Weight 15%
                    </span>
                    <span className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-900">
                      {simS.toFixed(3)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.00"
                    max="1.00"
                    step="0.01"
                    value={simS}
                    onChange={(e) => setSimS(parseFloat(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Neutral / Mild (0.00)</span>
                    <span>Frustrated (0.50)</span>
                    <span>Acute Distress / Legal (1.00)</span>
                  </div>
                </div>
              </div>

              {/* Right 5-col: Calculated Score Display & Action Feedback */}
              <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Calculated ML Priority Score
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <div className="text-4xl font-extrabold text-slate-900 font-mono tracking-tight">
                      {calculatedPriorityScore.toFixed(3)}
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${priorityStatusDetails.badge}`}>
                      {priorityStatusDetails.label}
                    </span>
                  </div>

                  <div className="mt-3 p-3 rounded-lg border text-xs space-y-1.5 bg-slate-50 border-slate-200">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>Dispatch SLA:</span>
                      <span className="text-slate-900">{priorityStatusDetails.dispatchTimeline}</span>
                    </div>
                    <p className="text-[11px] text-slate-600">{priorityStatusDetails.directive}</p>
                  </div>
                </div>

                {/* Mathematical calculation breakdown */}
                <div className="text-[11px] font-mono text-slate-500 bg-slate-100 p-2.5 rounded-lg">
                  <span>
                    (0.50 × {simU.toFixed(2)}) + (0.35 × {simE.toFixed(2)}) + (0.15 × {simS.toFixed(2)}) ={' '}
                    <strong className="text-slate-900">{calculatedPriorityScore.toFixed(3)}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Smart NLP Misrouting Engine vs Pre-Mapped Routing */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Shuffle size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Smart NLP Misrouting Engine vs. Static Pre-Mapped Routing
                  </h3>
                  <p className="text-xs text-slate-500">
                    Instead of sending grievances to generic pre-mapped departments, AI NLP dynamically dispatches tickets to the optimal officer based on topic context and workload.
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full shrink-0">
                {SMART_MISROUTING_ANALYSIS.speedupPercentage}% Turnaround Speedup
              </span>
            </div>

            {/* Performance Comparison Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Traditional Pre-Mapped Routing</span>
                <p className="text-lg font-bold text-rose-700 font-mono">14.8 Days Avg Latency</p>
                <span className="text-[11px] text-slate-500">34.2% Misrouting Rate across jurisdictions</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Smart Dynamic NLP Routing</span>
                <p className="text-lg font-bold text-emerald-700 font-mono">4.2 Days Avg Latency</p>
                <span className="text-[11px] text-slate-500">3.1% Residual Misroute Rate (Auto-Corrected)</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Total Cases Saved from Deadlock</span>
                <p className="text-lg font-bold text-slate-900 font-mono">6,840 Cases</p>
                <span className="text-[11px] text-slate-500">Prevented from cross-department circular transfers</span>
              </div>
            </div>

            {/* Side-by-Side Comparison Case Cards from Dataset */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase text-slate-500">
                Empirical Case Studies from 20,000 Dataset
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SMART_MISROUTING_ANALYSIS.comparisonCases.map((cs) => (
                  <div
                    key={cs.complaintId}
                    className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3 text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-800">
                        {cs.complaintId}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                        {cs.smartAiRouting.confidenceScore}% NLP Match
                      </span>
                    </div>

                    <p className="text-slate-700 font-medium italic">"{cs.description}"</p>

                    {/* Pre-mapped routing breakdown */}
                    <div className="p-2.5 bg-rose-50/70 border border-rose-100 rounded-lg space-y-1">
                      <span className="text-[10px] uppercase font-bold text-rose-900 block">
                        ❌ Traditional Pre-Mapped
                      </span>
                      <p className="text-[11px] text-slate-700 font-medium">{cs.traditionalRouting.department}</p>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>{cs.traditionalRouting.officer}</span>
                        <strong className="text-rose-800">{cs.traditionalRouting.avgResolutionDays} Days</strong>
                      </div>
                    </div>

                    {/* Dynamic AI NLP routing breakdown */}
                    <div className="p-2.5 bg-emerald-50/70 border border-emerald-100 rounded-lg space-y-1">
                      <span className="text-[10px] uppercase font-bold text-emerald-900 block">
                        ✅ Smart Dynamic NLP Routing
                      </span>
                      <p className="text-[11px] text-slate-900 font-bold">{cs.smartAiRouting.department}</p>
                      <div className="flex justify-between text-[10px] text-slate-600">
                        <span>{cs.smartAiRouting.officer}</span>
                        <strong className="text-emerald-800">{cs.smartAiRouting.avgResolutionDays} Days</strong>
                      </div>
                      <p className="text-[10px] text-emerald-950 pt-1 leading-tight">{cs.smartAiRouting.nlpReason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gemini NLP Sentiment & Entity Extraction Pipeline */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Tag size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Gemini NLP Sentiment & Distress Extraction Pipeline
                  </h3>
                  <p className="text-xs text-slate-500">
                    Extracts distress intensity, urgency tokens, and entities for direct ingestion into the CPGRAMS core pipeline.
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                CPGRAMS NLP Bridge Ready
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {SENTIMENT_KEYWORDS_DATA.slice(0, 5).map((kw) => (
                <div key={kw.keyword} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 truncate">{kw.keyword}</span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-600">{kw.occurrences.toLocaleString()} occurrences</div>
                  <div className="text-[10px] text-rose-700 font-semibold">Severity: {kw.avgScore}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 20,000 ML Dataset Sample Explorer */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet size={16} className="text-slate-700" />
                  Explore Sample Records from 20,000 ML Dataset
                </h3>
                <p className="text-xs text-slate-500">
                  Search across DOSEL, DOTEL, DEABD, and MORTH records with calculated U, E, S scores and root causes.
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search location, dept, issue..."
                  value={datasetSearchQuery}
                  onChange={(e) => setDatasetSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 text-slate-500 uppercase text-[10px]">
                    <th className="py-2.5 px-3">Complaint ID</th>
                    <th className="py-2.5 px-3">Dept</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Location</th>
                    <th className="py-2.5 px-3">U (Urgency)</th>
                    <th className="py-2.5 px-3">E (Density)</th>
                    <th className="py-2.5 px-3">S (Severity)</th>
                    <th className="py-2.5 px-3">Priority Score</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60">
                  {filteredDatasetSamples.map((sample) => (
                    <tr key={sample.complaintId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{sample.complaintId}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-700">{sample.department}</td>
                      <td className="py-2.5 px-3 text-slate-800">{sample.category}</td>
                      <td className="py-2.5 px-3 text-slate-600">{sample.specificLocation}</td>
                      <td className="py-2.5 px-3 font-mono">{sample.uTemporalUrgency.toFixed(3)}</td>
                      <td className="py-2.5 px-3 font-mono">{sample.eSpatialDensity.toFixed(3)}</td>
                      <td className="py-2.5 px-3 font-mono">{sample.sSentimentSeverity.toFixed(3)}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-900">
                        {sample.priorityScore.toFixed(3)}
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            sample.priorityStatus === 'Very High'
                              ? 'bg-rose-100 text-rose-800'
                              : sample.priorityStatus === 'High'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {sample.priorityStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleLoadPreset(sample)}
                          className="text-[11px] font-bold text-slate-900 hover:text-blue-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-50 cursor-pointer"
                        >
                          Load into Simulator
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
