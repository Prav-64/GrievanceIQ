import React, { useState, useMemo } from 'react';
import {
  MapPin,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Sliders,
  CheckCircle2,
  TrendingUp,
  Layers,
  Info,
  Building2,
  Activity,
  Flame,
  Clock,
  Zap,
} from 'lucide-react';
import { IndiaMap } from '../components/common/IndiaMap';
import {
  STATES_DATA,
  DEFAULT_HOTSPOT_SETTINGS,
  ML_DATASET_OVERVIEW,
  ML_DEPARTMENTS_ANALYSIS,
} from '../data/mockData';
import { StateMetric, DistrictMetric, HotspotSettings } from '../types';
import { KPICard } from '../components/common/KPICard';
import { AppLanguage, TRANSLATIONS } from '../utils/translations';

interface DistrictIntelligenceProps {
  onSelectDistrictCase?: (districtName: string) => void;
  onNavigateToGrievances?: () => void;
  language?: AppLanguage;
}

export const DistrictIntelligence: React.FC<DistrictIntelligenceProps> = ({
  onSelectDistrictCase,
  onNavigateToGrievances,
  language = 'en',
}) => {
  const t = TRANSLATIONS[language];
  const [activeLayer, setActiveLayer] = useState<'pending' | 'sla' | 'sentiment' | 'hotspots' | 'volume'>('pending');
  const [selectedState, setSelectedState] = useState<StateMetric | null>(null);
  const [selectedDistrictModal, setSelectedDistrictModal] = useState<DistrictMetric | null>(null);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState<boolean>(false);
  const [hotspotSettings, setHotspotSettings] = useState<HotspotSettings>(DEFAULT_HOTSPOT_SETTINGS);

  // Collect all sample dataset hotspot points
  const datasetHotspotLocations = useMemo(() => {
    const samples = [
      ...ML_DEPARTMENTS_ANALYSIS.MORTH.sampleRecords,
      ...ML_DEPARTMENTS_ANALYSIS.DOSEL.sampleRecords,
      ...ML_DEPARTMENTS_ANALYSIS.DOTEL.sampleRecords,
      ...ML_DEPARTMENTS_ANALYSIS.DEABD.sampleRecords,
    ];
    return samples;
  }, []);

  // Calculate dynamic metrics based on activeLayer and selectedState
  const dynamicKPIs = useMemo(() => {
    const states = selectedState ? [selectedState] : STATES_DATA;
    const totalPending = states.reduce((acc, s) => acc + s.pendingLoad, 0);
    const totalGrievances = states.reduce((acc, s) => acc + s.totalGrievances, 0);
    const totalResolved = states.reduce((acc, s) => acc + (s.resolvedCount || 0), 0);
    const avgSla = (states.reduce((acc, s) => acc + s.slaCompliancePct, 0) / states.length).toFixed(1);
    const totalSlaBreaches = states.reduce((acc, s) => acc + s.slaBreaches, 0);

    // Active hotspots matching custom settings
    const activeHotspotsCount = states.filter((s) => s.isPredictedHotspot).length;

    // Highest pending state/district
    let highestEntityName = 'Uttar Pradesh';
    let highestEntityVal = '11,840 pending';
    if (selectedState) {
      const highestDist = [...selectedState.districts].sort((a, b) => b.pendingLoad - a.pendingLoad)[0];
      if (highestDist) {
        highestEntityName = highestDist.districtName;
        highestEntityVal = `${highestDist.pendingLoad.toLocaleString()} pending`;
      }
    } else {
      const topState = [...STATES_DATA].sort((a, b) => b.pendingLoad - a.pendingLoad)[0];
      if (topState) {
        highestEntityName = topState.stateName;
        highestEntityVal = `${topState.pendingLoad.toLocaleString()} pending`;
      }
    }

    // Top SLA entity
    let topSlaName = 'Gujarat';
    let topSlaVal = '92.1%';
    if (selectedState) {
      const bestDist = [...selectedState.districts].sort((a, b) => b.slaCompliancePct - a.slaCompliancePct)[0];
      if (bestDist) {
        topSlaName = bestDist.districtName;
        topSlaVal = `${bestDist.slaCompliancePct}%`;
      }
    } else {
      const bestState = [...STATES_DATA].sort((a, b) => b.slaCompliancePct - a.slaCompliancePct)[0];
      if (bestState) {
        topSlaName = bestState.stateName;
        topSlaVal = `${bestState.slaCompliancePct}%`;
      }
    }

    // Return dynamic card config based on activeLayer
    if (activeLayer === 'pending') {
      return [
        {
          title: selectedState ? `${selectedState.stateName} Backlog` : 'Total Pending Backlog',
          value: totalPending.toLocaleString(),
          subValue: `${selectedState ? selectedState.districts.length + ' Districts' : 'Across 15 Hub States'}`,
          icon: <AlertTriangle size={18} />,
          accentColor: 'rose' as const,
        },
        {
          title: selectedState ? 'Top District Backlog' : 'Highest Backlog Hub',
          value: highestEntityName,
          subValue: highestEntityVal,
          icon: <MapPin size={18} />,
          accentColor: 'rose' as const,
        },
        {
          title: 'Avg Clearance Velocity',
          value: `${selectedState ? selectedState.avgResolutionDays : '5.8'} Days`,
          subValue: 'Statutory Target: <7 Days',
          icon: <Clock size={18} />,
          accentColor: 'blue' as const,
        },
        {
          title: 'Critical Risk Clusters',
          value: `${activeHotspotsCount} High-Load Zones`,
          subValue: 'Immediate Escalation Required',
          icon: <Sparkles size={18} />,
          accentColor: 'purple' as const,
        },
      ];
    } else if (activeLayer === 'sla') {
      return [
        {
          title: selectedState ? `${selectedState.stateName} SLA Rate` : 'National SLA Compliance',
          value: `${avgSla}%`,
          subValue: 'Charter Baseline: 85.0%',
          icon: <ShieldCheck size={18} />,
          accentColor: 'emerald' as const,
        },
        {
          title: 'Active SLA Breaches',
          value: totalSlaBreaches.toLocaleString(),
          subValue: 'Cases Exceeding Charter Limit',
          icon: <AlertTriangle size={18} />,
          accentColor: 'rose' as const,
        },
        {
          title: 'Top SLA Performer',
          value: topSlaName,
          subValue: `${topSlaVal} Compliance`,
          icon: <CheckCircle2 size={18} />,
          accentColor: 'emerald' as const,
        },
        {
          title: 'Breach Vulnerability Index',
          value: '11.4%',
          subValue: 'Projected 48-Hour Risk Queue',
          icon: <Activity size={18} />,
          accentColor: 'amber' as const,
        },
      ];
    } else if (activeLayer === 'hotspots') {
      return [
        {
          title: 'ML Hotspot Clusters',
          value: `${activeHotspotsCount} Active Zones`,
          subValue: `Threshold E >= ${hotspotSettings.spatialDensityThreshold}`,
          icon: <Flame size={18} />,
          accentColor: 'rose' as const,
        },
        {
          title: 'Primary Surge Driver',
          value: 'Exam Server & Road Erosion',
          subValue: 'DOSEL (680) & MORTH (1,120)',
          icon: <Zap size={18} />,
          accentColor: 'amber' as const,
        },
        {
          title: 'Spatial Density (E) Avg',
          value: '0.82 / 1.00',
          subValue: `Clustering Radius: ${hotspotSettings.clusterRadiusKm} km`,
          icon: <MapPin size={18} />,
          accentColor: 'purple' as const,
        },
        {
          title: 'Model Confidence Rate',
          value: '95.4% Precision',
          subValue: 'Trained on 20,000 ML Records',
          icon: <Sparkles size={18} />,
          accentColor: 'blue' as const,
        },
      ];
    } else {
      // Volume / Ingestion Layer
      return [
        {
          title: selectedState ? `${selectedState.stateName} Volume` : 'Total Ingestion Volume',
          value: totalGrievances.toLocaleString(),
          subValue: 'Temporal Coverage: 2023–2026',
          icon: <Building2 size={18} />,
          accentColor: 'blue' as const,
        },
        {
          title: 'Disposal Completion',
          value: totalResolved.toLocaleString(),
          subValue: `${((totalResolved / (totalGrievances || 1)) * 100).toFixed(1)}% Redressal Rate`,
          icon: <CheckCircle2 size={18} />,
          accentColor: 'emerald' as const,
        },
        {
          title: 'Active Nodal Officer Desks',
          value: '420 Desks',
          subValue: 'Central & State Portals',
          icon: <ShieldCheck size={18} />,
          accentColor: 'purple' as const,
        },
        {
          title: 'Monthly Intake Velocity',
          value: '4,180 / Day',
          subValue: '+6.8% Quarter Growth',
          icon: <TrendingUp size={18} />,
          accentColor: 'amber' as const,
        },
      ];
    }
  }, [activeLayer, selectedState, hotspotSettings]);

  // Filtered dataset points based on hotspot settings
  const activeDatasetClusters = useMemo(() => {
    return datasetHotspotLocations.filter(
      (loc) =>
        loc.eSpatialDensity >= hotspotSettings.spatialDensityThreshold &&
        loc.uTemporalUrgency >= hotspotSettings.temporalUrgencyThreshold
    );
  }, [datasetHotspotLocations, hotspotSettings]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Top Banner Header with Settings Toggle */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-slate-100 text-slate-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-slate-200 uppercase tracking-wider flex items-center gap-1">
              <MapPin size={13} className="text-slate-700" />
              {t.tabMaps}
            </span>
            <span className="text-xs text-slate-500 font-mono">
              20,000 ML Records • 4 Key Ministries
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            {t.geospatialTitle}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-2xl">
            {t.geospatialSubtitle}
          </p>
        </div>

        {/* State Quick Selector & Hotspot Settings Trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowSettingsDrawer(!showSettingsDrawer)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              showSettingsDrawer
                ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Sliders size={14} />
            <span>Hotspot Settings</span>
          </button>

          <select
            id="state-quick-select"
            value={selectedState?.stateCode || ''}
            onChange={(e) => {
              const st = STATES_DATA.find((s) => s.stateCode === e.target.value);
              setSelectedState(st || null);
            }}
            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10 cursor-pointer"
          >
            <option value="">{t.nationalView} (All 15 States)</option>
            {STATES_DATA.map((st) => (
              <option key={st.stateCode} value={st.stateCode}>
                {st.stateName} ({st.pendingLoad.toLocaleString()} {t.pendingCases})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Regional Hotspot Settings Drawer */}
      {showSettingsDrawer && (
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                <Sliders size={16} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Regional Hotspot Settings & Threshold Parameters
                </h3>
                <p className="text-xs text-slate-500">
                  Calibrate spatial density (E), urgency (U), and clustering sensitivity on the 20,000 record dataset.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setHotspotSettings(DEFAULT_HOTSPOT_SETTINGS)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1 bg-white border border-slate-200 rounded-lg cursor-pointer"
            >
              Reset Defaults
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            {/* Threshold 1: Spatial Density (E) */}
            <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-center font-bold text-slate-800">
                <span>Spatial Density Threshold (E)</span>
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-900">
                  {hotspotSettings.spatialDensityThreshold.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="0.40"
                max="0.95"
                step="0.05"
                value={hotspotSettings.spatialDensityThreshold}
                onChange={(e) =>
                  setHotspotSettings({
                    ...hotspotSettings,
                    spatialDensityThreshold: parseFloat(e.target.value),
                  })
                }
                className="w-full accent-slate-900 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500">
                Minimum concentration of grievances per geographic cell required to flag an anomaly cluster.
              </p>
            </div>

            {/* Threshold 2: Temporal Urgency (U) */}
            <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-center font-bold text-slate-800">
                <span>Temporal Urgency Threshold (U)</span>
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-900">
                  {hotspotSettings.temporalUrgencyThreshold.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="0.40"
                max="0.95"
                step="0.05"
                value={hotspotSettings.temporalUrgencyThreshold}
                onChange={(e) =>
                  setHotspotSettings({
                    ...hotspotSettings,
                    temporalUrgencyThreshold: parseFloat(e.target.value),
                  })
                }
                className="w-full accent-slate-900 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500">
                Rate of rapid ticket escalation within 48–72 hours triggering proactive nodal alerts.
              </p>
            </div>

            {/* Threshold 3: Cluster Radius & Sensitivity */}
            <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-center font-bold text-slate-800">
                <span>Clustering Radius</span>
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-900">
                  {hotspotSettings.clusterRadiusKm} km
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={hotspotSettings.clusterRadiusKm}
                onChange={(e) =>
                  setHotspotSettings({
                    ...hotspotSettings,
                    clusterRadiusKm: parseInt(e.target.value, 10),
                  })
                }
                className="w-full accent-slate-900 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500">
                Geographic radius used by the ML engine to aggregate recurring citizen complaints into unified clusters.
              </p>
            </div>
          </div>

          {/* Quick Alert on Active Hotspots */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 flex items-center justify-between text-xs text-amber-900 font-medium">
            <div className="flex items-center gap-2">
              <Info size={15} className="text-amber-700 shrink-0" />
              <span>
                Based on current thresholds, <strong>{activeDatasetClusters.length} dataset hotspot locations</strong> and{' '}
                <strong>7 state clusters</strong> are actively flagged for prioritized intervention.
              </span>
            </div>
            <button
              onClick={() => setActiveLayer('hotspots')}
              className="text-xs font-bold text-amber-950 underline hover:no-underline cursor-pointer shrink-0"
            >
              Highlight on Map →
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Geospatial KPI Cards (Updates dynamically on layer change & state selection) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {dynamicKPIs.map((kpi, idx) => (
          <KPICard
            key={idx}
            title={kpi.title}
            value={kpi.value}
            subValue={kpi.subValue}
            icon={kpi.icon}
            accentColor={kpi.accentColor}
          />
        ))}
      </div>

      {/* Interactive India Geospatial Map */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Interactive Geospatial Command Layer
            </h3>
            <p className="text-xs text-slate-500">
              Click on any layer tab (Pending Backlog, SLA, Regional Hotspots) or drill into state hubs to inspect districts.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg border border-slate-200">
              Active Layer: <strong className="uppercase">{activeLayer}</strong>
            </span>
          </div>
        </div>

        <IndiaMap
          states={STATES_DATA}
          activeLayer={activeLayer}
          onLayerChange={setActiveLayer}
          selectedState={selectedState}
          onSelectState={setSelectedState}
          onSelectDistrict={(dist) => setSelectedDistrictModal(dist)}
          language={language}
        />
      </div>

      {/* Real 20,000 ML Dataset Geospatial Case Hotspots Feed */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
              <Layers size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                High-Density Regional Hotspots Identified in 20,000 Dataset
              </h3>
              <p className="text-xs text-slate-500">
                Real coordinate clusters with tri-factor Priority Score = 0.50*U + 0.35*E + 0.15*S
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Showing Top Key Nodes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {datasetHotspotLocations.map((loc) => {
            const isVeryHigh = loc.priorityStatus === 'Very High';
            const isHigh = loc.priorityStatus === 'High';
            return (
              <div
                key={loc.complaintId}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200/70 hover:border-slate-300 transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">
                      {loc.complaintId} • {loc.department}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 mt-1">
                      {loc.specificLocation}
                    </h4>
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                      isVeryHigh
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : isHigh
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}
                  >
                    {loc.priorityStatus} ({loc.priorityScore.toFixed(3)})
                  </span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 italic">
                  "{loc.complaintText}"
                </p>

                {/* Tri-factor breakdown chips */}
                <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] bg-white p-2 rounded-lg border border-slate-200/60 font-mono">
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-bold">U (Urgency)</span>
                    <span className="font-bold text-slate-800">{loc.uTemporalUrgency.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-bold">E (Density)</span>
                    <span className="font-bold text-slate-800">{loc.eSpatialDensity.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-bold">S (Severity)</span>
                    <span className="font-bold text-slate-800">{loc.sSentimentSeverity.toFixed(2)}</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 bg-slate-100/70 p-2 rounded-lg space-y-0.5">
                  <span className="font-bold text-slate-700 block">Root Cause Diagnosis:</span>
                  <p className="text-slate-600 leading-tight">{loc.rootCause}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* District Detail Modal if clicked */}
      {selectedDistrictModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl p-6 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold text-slate-900 uppercase bg-slate-100 px-2 py-0.5 rounded-md">
                  {t.districtDetails}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {selectedDistrictModal.districtName}, {selectedDistrictModal.stateName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDistrictModal(null)}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold p-1 cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold">{t.recordsCount}</span>
                  <p className="text-sm font-bold text-slate-900 font-mono">
                    {selectedDistrictModal.totalGrievances.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold">{t.thPending}</span>
                  <p className="text-sm font-bold text-rose-700 font-mono">
                    {selectedDistrictModal.pendingLoad.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold">{t.thSlaCompliance}</span>
                  <p className="text-sm font-bold text-emerald-700 font-mono">
                    {selectedDistrictModal.slaCompliancePct}%
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold">{t.avgResolutionTime}</span>
                  <p className="text-sm font-bold text-slate-900 font-mono">
                    {selectedDistrictModal.avgResolutionDays} days
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1">
                <span className="text-[11px] font-bold text-slate-900 uppercase">{t.thPrimaryIssue}</span>
                <p className="text-xs text-slate-700 font-medium">{selectedDistrictModal.topIssue}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1">
                <span className="text-[11px] font-bold text-slate-500 uppercase">{t.nodalOfficer}</span>
                <p className="text-xs text-slate-900 font-bold">{selectedDistrictModal.nodalOfficer}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
              {onNavigateToGrievances && (
                <button
                  onClick={() => {
                    setSelectedDistrictModal(null);
                    onNavigateToGrievances();
                  }}
                  className="px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 rounded-xl flex items-center gap-1 cursor-pointer"
                >
                  {t.viewRegistry}
                </button>
              )}
              <button
                onClick={() => setSelectedDistrictModal(null)}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 ml-auto cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
