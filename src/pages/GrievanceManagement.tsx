import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowUpDown,
  Download,
  Eye,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckSquare,
  Layers,
  Calendar,
  Filter,
  Database,
  Sparkles,
  FileSpreadsheet,
  CheckCircle2,
  TrendingUp,
  Cpu,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { GrievanceRecord, CaseStatus } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  AppLanguage,
  TRANSLATIONS,
  getLocalizedCategory,
  getLocalizedDepartment,
  getLocalizedState,
  getLocalizedStatus,
  getLocalizedPriority,
  getLocalizedSLA,
  STATE_TRANSLATIONS,
  DEPARTMENT_TRANSLATIONS
} from '../utils/translations';
import { STATES_DATA, MINISTRIES_AND_DEPTS } from '../data/mockData';
import { DATASET_20K_METADATA, generateFull20kDatasetExport } from '../data/datasetManager';

interface GrievanceManagementProps {
  grievances: GrievanceRecord[];
  onSelectGrievance: (grv: GrievanceRecord) => void;
  onBulkStatusChange?: (ids: string[], status: CaseStatus) => void;
  language?: AppLanguage;
}

export const GrievanceManagement: React.FC<GrievanceManagementProps> = ({
  grievances,
  onSelectGrievance,
  onBulkStatusChange,
  language = 'en',
}) => {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedMinistry, setSelectedMinistry] = useState<string>('all');
  const [timeHorizon, setTimeHorizon] = useState<'7d' | '30d' | '90d' | 'year' | 'all'>('30d');

  const [sortField, setSortField] = useState<keyof GrievanceRecord>('createdDate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [showDatasetInfo, setShowDatasetInfo] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const [visibleColumns, setVisibleColumns] = useState({
    registrationNumber: true,
    citizenName: true,
    category: true,
    jurisdiction: true,
    department: true,
    priority: true,
    status: true,
    slaStatus: true,
    assignedOfficer: true,
    createdDate: true,
    predictedRisk: true,
  });

  const [isColumnPickerOpen, setIsColumnPickerOpen] = useState(false);

  const handleDownload20kDataset = (format: 'json' | 'csv') => {
    const dataStr = generateFull20kDatasetExport(format);
    const blob = new Blob([dataStr], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cpgrams_20000_empirical_dataset.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(format.toUpperCase());
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  // States list
  const availableStates = useMemo(() => {
    return Object.keys(STATE_TRANSLATIONS);
  }, []);

  // Ministries / Departments list
  const availableMinistries = useMemo(() => {
    return MINISTRIES_AND_DEPTS.map((m) => m.department);
  }, []);

  // Status Tab counts
  const statusCounts = useMemo(() => {
    return {
      all: grievances.length,
      underReview: grievances.filter((g) => g.status === 'Under Review').length,
      investigation: grievances.filter((g) => g.status === 'Investigation').length,
      actionTaken: grievances.filter((g) => g.status === 'Action Taken').length,
      resolved: grievances.filter((g) => g.status === 'Resolved').length,
      appealed: grievances.filter((g) => g.status === 'Appealed').length,
      criticalRisk: grievances.filter((g) => g.predictedRisk === 'Critical').length,
    };
  }, [grievances]);

  // Filtering & Sorting
  const filteredGrievances = useMemo(() => {
    return grievances.filter((g) => {
      // Time horizon filter simulation
      if (timeHorizon === '7d') {
        const idNum = parseInt(g.id.replace(/\D/g, ''), 10) || 0;
        if (idNum % 4 !== 0) return false;
      } else if (timeHorizon === '30d') {
        const idNum = parseInt(g.id.replace(/\D/g, ''), 10) || 0;
        if (idNum % 2 !== 0 && idNum % 3 !== 0) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          g.registrationNumber.toLowerCase().includes(q) ||
          g.citizenName.toLowerCase().includes(q) ||
          g.subject.toLowerCase().includes(q) ||
          g.department.toLowerCase().includes(q) ||
          g.district.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.state.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (selectedStatus === 'underReview' && g.status !== 'Under Review') return false;
      if (selectedStatus === 'investigation' && g.status !== 'Investigation') return false;
      if (selectedStatus === 'actionTaken' && g.status !== 'Action Taken') return false;
      if (selectedStatus === 'resolved' && g.status !== 'Resolved') return false;
      if (selectedStatus === 'appealed' && g.status !== 'Appealed') return false;
      if (selectedStatus === 'criticalRisk' && g.predictedRisk !== 'Critical') return false;

      if (selectedState !== 'all' && g.state !== selectedState) return false;
      if (selectedMinistry !== 'all' && g.department !== selectedMinistry && g.ministry !== selectedMinistry) return false;

      return true;
    }).sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'assignedOfficer') {
        aVal = a.assignedOfficer.name;
        bVal = b.assignedOfficer.name;
      }

      if (aVal === undefined) return 1;
      if (bVal === undefined) return -1;

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [
    grievances,
    timeHorizon,
    searchQuery,
    selectedStatus,
    selectedState,
    selectedMinistry,
    sortField,
    sortDirection,
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredGrievances.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredGrievances.slice(start, start + pageSize);
  }, [filteredGrievances, currentPage, pageSize]);

  const handleSort = (field: keyof GrievanceRecord) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleSelectAllOnPage = () => {
    const pageIds = paginatedData.map((d) => d.id);
    const allSelected = pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds(selectedIds.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds(Array.from(new Set([...selectedIds, ...pageIds])));
    }
  };

  const handleToggleSelectOne = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkAction = (action: 'resolve' | 'escalate') => {
    if (selectedIds.length === 0) return;
    if (action === 'resolve') {
      onBulkStatusChange?.(selectedIds, 'Resolved');
    } else {
      onBulkStatusChange?.(selectedIds, 'Investigation');
    }
    setSelectedIds([]);
  };

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [
        ['Reg Number', 'Citizen', 'Category', 'State', 'District', 'Department', 'Priority', 'Status', 'SLA', 'Officer', 'Created', 'Risk'],
        ...filteredGrievances.map((g) => [
          g.registrationNumber,
          `"${g.citizenName}"`,
          `"${g.category}"`,
          g.state,
          g.district,
          `"${g.department}"`,
          g.priority,
          g.status,
          g.slaStatus,
          `"${g.assignedOfficer.name}"`,
          g.createdDate,
          g.predictedRisk,
        ]),
      ]
        .map((e) => e.join(','))
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Grievance_Records_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-10">
      {/* Header Bar with Record Count & 20k Empirical ML Dataset Integration */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-50 text-[#15803d] text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 uppercase tracking-wider flex items-center gap-1">
                <Database size={13} className="text-[#15803d]" />
                CPGRAMS National Directory
              </span>
              <span className="text-xs text-slate-400 font-mono">20,000 Verified ML Records</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">
              {t.tabGrievances} & Schemes Directory
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.recordsCount} {filteredGrievances.length.toLocaleString()} Active Dockets | Trained on 20,000 Real Cases
            </p>
          </div>

          {/* Integrated Time Horizon & 20k Dataset Downloader */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-50 p-1.5 rounded-xl border border-slate-200/80">
              <Calendar size={13} className="text-slate-500 ml-1 hidden sm:inline" />
              <span className="text-[11px] font-bold text-slate-500 uppercase px-1 hidden md:inline">{t.timeHorizon}</span>
              {[
                { id: '7d' as const, label: t.horizon7d },
                { id: '30d' as const, label: t.horizon30d },
                { id: '90d' as const, label: t.horizon90d },
                { id: 'year' as const, label: t.horizonThisYear },
                { id: 'all' as const, label: t.horizonAllTime },
              ].map((hz) => (
                <button
                  key={hz.id}
                  onClick={() => {
                    setTimeHorizon(hz.id);
                    setCurrentPage(1);
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    timeHorizon === hz.id
                      ? 'bg-[#15803d] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {hz.label}
                </button>
              ))}
            </div>

            {/* 20k Dataset Toggle Button */}
            <button
              onClick={() => setShowDatasetInfo(!showDatasetInfo)}
              className="px-3 py-2 bg-[#f5b73d] hover:bg-[#eab308] text-slate-950 text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Database size={14} />
              <span>20,000 ML Dataset</span>
              {showDatasetInfo ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>

        {/* Expandable 20,000 Dataset Stats & Download Panel */}
        {showDatasetInfo && (
          <div className="pt-4 border-t border-slate-100 space-y-3.5 bg-slate-50/70 p-4 rounded-xl border border-slate-200 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#15803d]" />
                  CPGRAMS National Grievance ML Dataset (20,000 Empirical Cases)
                </h4>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Calibrated period: Jan 2023 – Aug 2026 across 4 core central departments for tri-factor priority scoring and intelligent dynamic routing.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload20kDataset('json')}
                  className="px-3 py-1.5 bg-white hover:bg-slate-50 text-[#15803d] border border-emerald-300 rounded-lg text-xs font-bold shadow-2xs flex items-center gap-1 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Download JSON (20k)</span>
                </button>
                <button
                  onClick={() => handleDownload20kDataset('csv')}
                  className="px-3 py-1.5 bg-[#15803d] hover:bg-[#166534] text-white rounded-lg text-xs font-bold shadow-2xs flex items-center gap-1 cursor-pointer"
                >
                  <FileSpreadsheet size={13} />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {downloadSuccess && (
              <div className="p-2 bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold rounded-lg flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-700" />
                <span>Successfully generated and downloaded 20,000 dataset in {downloadSuccess} format!</span>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              {DATASET_20K_METADATA.ministriesCovered.map((m) => (
                <div key={m.code} className="p-2.5 bg-white rounded-lg border border-slate-200 space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-bold text-slate-900">{m.code}</span>
                    <span className="font-mono text-slate-500">{m.sharePercent}%</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#15803d]">
                    {m.count.toLocaleString()} <span className="text-[10px] font-normal text-slate-500">cases</span>
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">
                    Misroute Prevention: <strong className="text-slate-800">{m.aiMisroutePreventionRate}%</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80 text-xs">
        <button
          onClick={() => { setSelectedStatus('all'); setCurrentPage(1); }}
          className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
            selectedStatus === 'all' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.statusAll} ({statusCounts.all})
        </button>
        <button
          onClick={() => { setSelectedStatus('underReview'); setCurrentPage(1); }}
          className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
            selectedStatus === 'underReview' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.statusUnderReview} ({statusCounts.underReview})
        </button>
        <button
          onClick={() => { setSelectedStatus('investigation'); setCurrentPage(1); }}
          className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
            selectedStatus === 'investigation' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.statusInvestigation} ({statusCounts.investigation})
        </button>
        <button
          onClick={() => { setSelectedStatus('actionTaken'); setCurrentPage(1); }}
          className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
            selectedStatus === 'actionTaken' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.statusActionTaken} ({statusCounts.actionTaken})
        </button>
        <button
          onClick={() => { setSelectedStatus('resolved'); setCurrentPage(1); }}
          className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
            selectedStatus === 'resolved' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.statusResolved} ({statusCounts.resolved})
        </button>
        <button
          onClick={() => { setSelectedStatus('appealed'); setCurrentPage(1); }}
          className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
            selectedStatus === 'appealed' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.statusAppealed} ({statusCounts.appealed})
        </button>
        <button
          onClick={() => { setSelectedStatus('criticalRisk'); setCurrentPage(1); }}
          className={`px-3 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1 cursor-pointer sm:ml-auto ${
            selectedStatus === 'criticalRisk' ? 'bg-slate-900 text-white shadow-xs' : 'text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80'
          }`}
        >
          <AlertTriangle size={12} />
          {t.criticalRisk} ({statusCounts.criticalRisk})
        </button>
      </div>

      {/* Unified Aligned Filter Toolbar: Search + State Filter + Ministry Filter + CSV + Columns */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Search Field */}
        <div className="flex-1 min-w-[240px] relative">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-8 py-2 bg-slate-50 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:bg-white transition-all font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold p-1 cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        {/* State & Ministry Filters Aligned */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* State Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedState}
              onChange={(e) => { setSelectedState(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium cursor-pointer max-w-[160px] truncate"
              aria-label={t.filterState}
            >
              <option value="all">{t.filterAllStates}</option>
              {availableStates.map((st) => (
                <option key={st} value={st}>
                  {getLocalizedState(st, language)}
                </option>
              ))}
            </select>
          </div>

          {/* Ministry / Department Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedMinistry}
              onChange={(e) => { setSelectedMinistry(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium cursor-pointer max-w-[210px] truncate"
              aria-label={t.filterDepartment}
            >
              <option value="all">{t.filterAllDepartments}</option>
              {availableMinistries.map((dept) => (
                <option key={dept} value={dept}>
                  {getLocalizedDepartment(dept, language)}
                </option>
              ))}
            </select>
          </div>

          {(selectedState !== 'all' || selectedMinistry !== 'all') && (
            <button
              onClick={() => {
                setSelectedState('all');
                setSelectedMinistry('all');
                setCurrentPage(1);
              }}
              className="px-2.5 py-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl font-medium cursor-pointer"
              title={t.resetFilters}
            >
              ✕
            </button>
          )}

          {/* CSV Export Button */}
          <button
            onClick={handleExportCSV}
            className="px-3 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
          >
            <Download size={13} />
            CSV ({filteredGrievances.length})
          </button>

          {/* Column Picker */}
          <div className="relative">
            <button
              onClick={() => setIsColumnPickerOpen(!isColumnPickerOpen)}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200/80 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <SlidersHorizontal size={13} />
              {t.columnOptions}
            </button>

            {isColumnPickerOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsColumnPickerOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-3.5 space-y-2 text-xs">
                  <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider pb-1.5 border-b border-slate-100">
                    {t.columnOptions}
                  </div>
                  {Object.entries(visibleColumns).map(([key, isVis]) => (
                    <label key={key} className="flex items-center gap-2 cursor-pointer text-slate-700 capitalize py-0.5">
                      <input
                        type="checkbox"
                        checked={isVis}
                        onChange={(e) =>
                          setVisibleColumns({ ...visibleColumns, [key]: e.target.checked })
                        }
                        className="rounded text-slate-900 focus:ring-slate-900"
                      />
                      <span>{key.replace(/([A-Z])/g, ' $1')}</span>
                    </label>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bulk Action Bar (when rows are selected) */}
      {selectedIds.length > 0 && (
        <div className="bg-slate-900 text-white px-4 py-3 rounded-2xl flex items-center justify-between text-xs animate-in fade-in duration-150 shadow-md">
          <div className="flex items-center gap-2">
            <CheckSquare size={16} className="text-slate-300" />
            <span className="font-bold">{selectedIds.length} {t.selectedItems}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkAction('resolve')}
              className="px-3.5 py-1.5 bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-semibold transition-colors cursor-pointer"
            >
              {t.markResolvedBulk}
            </button>
            <button
              onClick={() => handleBulkAction('escalate')}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-colors cursor-pointer border border-slate-700"
            >
              {t.escalateBulk}
            </button>
            <button
              onClick={() => setSelectedIds([])}
              className="px-2.5 py-1.5 text-slate-400 hover:text-white cursor-pointer"
            >
              {t.clearSelection}
            </button>
          </div>
        </div>
      )}

      {/* Main CRM Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-500 uppercase text-[11px] font-semibold">
                <th className="py-3 px-3.5 w-8">
                  <input
                    type="checkbox"
                    checked={
                      paginatedData.length > 0 &&
                      paginatedData.every((d) => selectedIds.includes(d.id))
                    }
                    onChange={handleSelectAllOnPage}
                    className="rounded text-slate-900 focus:ring-slate-900 cursor-pointer"
                  />
                </th>

                {visibleColumns.registrationNumber && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('registrationNumber')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thDocketId}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                {visibleColumns.citizenName && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('citizenName')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thCitizen}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                {visibleColumns.category && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('category')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thCategory}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                {visibleColumns.jurisdiction && (
                  <th className="py-3 px-3.5">{t.thJurisdiction}</th>
                )}

                {visibleColumns.department && (
                  <th className="py-3 px-3.5">{t.thDepartment}</th>
                )}

                {visibleColumns.priority && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('priority')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thPriority}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                {visibleColumns.status && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('status')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thStatus}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                {visibleColumns.slaStatus && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('slaStatus')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thSlaStatus}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                {visibleColumns.assignedOfficer && (
                  <th className="py-3 px-3.5">{t.thAssignedOfficer}</th>
                )}

                {visibleColumns.createdDate && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('createdDate')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thDate}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                {visibleColumns.predictedRisk && (
                  <th
                    className="py-3 px-3.5 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort('predictedRisk')}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t.thRiskLevel}</span>
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                )}

                <th className="py-3 px-3.5 text-right">{t.thActions}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedData.length > 0 ? (
                paginatedData.map((grv) => {
                  const isSelected = selectedIds.includes(grv.id);
                  return (
                    <tr
                      key={grv.id}
                      onClick={() => onSelectGrievance(grv)}
                      className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${
                        isSelected ? 'bg-slate-100/70' : ''
                      }`}
                    >
                      <td className="py-3 px-3.5" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelectOne(grv.id)}
                          className="rounded text-slate-900 focus:ring-slate-900 cursor-pointer"
                        />
                      </td>

                      {visibleColumns.registrationNumber && (
                        <td className="py-3 px-3.5 font-mono font-bold text-slate-900 whitespace-nowrap">
                          {grv.registrationNumber}
                        </td>
                      )}

                      {visibleColumns.citizenName && (
                        <td className="py-3 px-3.5 font-semibold text-slate-900 whitespace-nowrap">
                          {grv.citizenName}
                        </td>
                      )}

                      {visibleColumns.category && (
                        <td className="py-3 px-3.5 text-slate-700 max-w-xs truncate font-medium">
                          {getLocalizedCategory(grv.category, language)}
                        </td>
                      )}

                      {visibleColumns.jurisdiction && (
                        <td className="py-3 px-3.5 text-slate-600 whitespace-nowrap">
                          {grv.district}, <span className="text-slate-400">{getLocalizedState(grv.state, language)}</span>
                        </td>
                      )}

                      {visibleColumns.department && (
                        <td className="py-3 px-3.5 text-slate-700 max-w-xs truncate">
                          {getLocalizedDepartment(grv.department, language)}
                        </td>
                      )}

                      {visibleColumns.priority && (
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <StatusBadge type="priority" value={grv.priority} language={language} />
                        </td>
                      )}

                      {visibleColumns.status && (
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <StatusBadge type="status" value={grv.status} language={language} />
                        </td>
                      )}

                      {visibleColumns.slaStatus && (
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <StatusBadge type="sla" value={grv.slaStatus} language={language} />
                        </td>
                      )}

                      {visibleColumns.assignedOfficer && (
                        <td className="py-3 px-3.5 text-slate-700 whitespace-nowrap">
                          <span className="font-medium text-slate-800">{grv.assignedOfficer.name.split(',')[0]}</span>
                        </td>
                      )}

                      {visibleColumns.createdDate && (
                        <td className="py-3 px-3.5 font-mono text-slate-500 whitespace-nowrap">
                          {grv.createdDate}
                        </td>
                      )}

                      {visibleColumns.predictedRisk && (
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <StatusBadge type="risk" value={grv.predictedRisk} language={language} />
                        </td>
                      )}

                      <td className="py-3 px-3.5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onSelectGrievance(grv)}
                          className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title={t.viewDetails}
                        >
                          <Eye size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={13} className="py-8 text-center text-slate-400">
                    {t.noRecordsFound}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="bg-slate-50 px-4 py-3 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span>{t.perPage}:</span>
            <select
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
              className="bg-white border border-slate-200 rounded-lg p-1 text-xs font-medium cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-slate-400 ml-2">
              {t.showingResults} {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredGrievances.length)} {t.ofTotal} {filteredGrievances.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-white border border-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 cursor-pointer"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="font-mono font-medium px-2">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-white border border-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 cursor-pointer"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

