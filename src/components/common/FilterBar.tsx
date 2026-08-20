import React from 'react';
import { RotateCcw } from 'lucide-react';
import { GlobalFilterState } from '../../types';
import { MINISTRIES_AND_DEPTS, STATES_AND_DISTRICTS } from '../../data/mockData';
import { AppLanguage, TRANSLATIONS, getLocalizedState, getLocalizedDepartment } from '../../utils/translations';

interface FilterBarProps {
  filters: GlobalFilterState;
  onFilterChange: (newFilters: Partial<GlobalFilterState>) => void;
  onReset: () => void;
  totalFilteredCount?: number;
  showTimeHorizon?: boolean;
  language?: AppLanguage;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onReset,
  totalFilteredCount,
  showTimeHorizon = false,
  language = 'en',
}) => {
  const t = TRANSLATIONS[language];
  const totalStatesCount = Object.keys(STATES_AND_DISTRICTS).length; // 15
  const totalDeptsCount = MINISTRIES_AND_DEPTS.length; // 10

  const selectedStateObj = filters.state ? STATES_AND_DISTRICTS[filters.state] : null;
  const availableDistricts = selectedStateObj ? selectedStateObj.districts : [];

  const hasActiveFilters =
    filters.state !== '' ||
    filters.district !== '' ||
    filters.department !== '' ||
    filters.category !== '' ||
    filters.priority !== '' ||
    filters.status !== '' ||
    filters.riskLevel !== '';

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3">
      {/* 6-Column Filter Grid matching Image 1 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* 1. STATE / UT */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            {language === 'hi' ? 'राज्य / केंद्र शासित' : language === 'mr' ? 'राज्य / केंद्रशासित' : 'STATE / UT'}
          </label>
          <select
            value={filters.state}
            onChange={(e) => onFilterChange({ state: e.target.value, district: '' })}
            className="w-full text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl py-2 px-2.5 text-slate-800 font-semibold focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all cursor-pointer truncate"
          >
            <option value="">
              {language === 'hi' ? `सभी राज्य (${totalStatesCount})` : language === 'mr' ? `सर्व राज्ये (${totalStatesCount})` : `All States (${totalStatesCount})`}
            </option>
            {Object.keys(STATES_AND_DISTRICTS).map((st) => (
              <option key={st} value={st}>
                {getLocalizedState(st, language)}
              </option>
            ))}
          </select>
        </div>

        {/* 2. DISTRICT */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            {language === 'hi' ? 'जिला' : language === 'mr' ? 'जिल्हा' : 'DISTRICT'}
          </label>
          <select
            value={filters.district}
            onChange={(e) => onFilterChange({ district: e.target.value })}
            disabled={!filters.state}
            className="w-full text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl py-2 px-2.5 text-slate-800 font-semibold focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all disabled:opacity-50 disabled:bg-slate-50/50 disabled:cursor-not-allowed cursor-pointer truncate"
          >
            <option value="">
              {!filters.state
                ? (language === 'hi' ? 'पहले राज्य चुनें' : language === 'mr' ? 'प्रथम राज्य निवडा' : 'Select State First')
                : (language === 'hi' ? `सभी जिले (${availableDistricts.length})` : language === 'mr' ? `सर्व जिल्हे (${availableDistricts.length})` : `All Districts (${availableDistricts.length})`)}
            </option>
            {availableDistricts.map((dst) => (
              <option key={dst} value={dst}>{dst}</option>
            ))}
          </select>
        </div>

        {/* 3. DEPARTMENT */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            {language === 'hi' ? 'विभाग' : language === 'mr' ? 'विभाग' : 'DEPARTMENT'}
          </label>
          <select
            value={filters.department}
            onChange={(e) => onFilterChange({ department: e.target.value })}
            className="w-full text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl py-2 px-2.5 text-slate-800 font-semibold focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all truncate cursor-pointer"
          >
            <option value="">
              {language === 'hi' ? `सभी विभाग (${totalDeptsCount})` : language === 'mr' ? `सर्व विभाग (${totalDeptsCount})` : `All Departments (${totalDeptsCount})`}
            </option>
            {MINISTRIES_AND_DEPTS.map((m) => (
              <option key={m.department} value={m.department}>
                {getLocalizedDepartment(m.department, language)}
              </option>
            ))}
          </select>
        </div>

        {/* 4. PRIORITY */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            {language === 'hi' ? 'प्राथमिकता' : language === 'mr' ? 'प्राधान्य' : 'PRIORITY'}
          </label>
          <select
            value={filters.priority}
            onChange={(e) => onFilterChange({ priority: e.target.value })}
            className="w-full text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl py-2 px-2.5 text-slate-800 font-semibold focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all cursor-pointer truncate"
          >
            <option value="">
              {language === 'hi' ? 'सभी प्राथमिकताएं' : language === 'mr' ? 'सर्व प्राधान्ये' : 'All Priorities'}
            </option>
            <option value="Critical">{t.priorityCritical}</option>
            <option value="High">{t.priorityHigh}</option>
            <option value="Medium">{t.priorityMedium}</option>
            <option value="Low">{t.priorityLow}</option>
          </select>
        </div>

        {/* 5. STATUS */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            {language === 'hi' ? 'स्थिति' : language === 'mr' ? 'स्थिती' : 'STATUS'}
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange({ status: e.target.value })}
            className="w-full text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl py-2 px-2.5 text-slate-800 font-semibold focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all cursor-pointer truncate"
          >
            <option value="">
              {language === 'hi' ? 'सभी स्थितियां' : language === 'mr' ? 'सर्व स्थिती' : 'All Statuses'}
            </option>
            <option value="Registered">{t.statusRegistered}</option>
            <option value="Under Review">{t.statusUnderReview}</option>
            <option value="Investigation">{t.statusInvestigation}</option>
            <option value="Action Taken">{t.statusActionTaken}</option>
            <option value="Resolved">{t.statusResolved}</option>
            <option value="Appealed">{t.statusAppealed}</option>
            <option value="Closed">{t.statusClosed}</option>
          </select>
        </div>

        {/* 6. RISK LEVEL */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            {language === 'hi' ? 'जोखिम स्तर' : language === 'mr' ? 'धोका पातळी' : 'RISK LEVEL'}
          </label>
          <select
            value={filters.riskLevel}
            onChange={(e) => onFilterChange({ riskLevel: e.target.value })}
            className="w-full text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl py-2 px-2.5 text-slate-800 font-semibold focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all cursor-pointer truncate"
          >
            <option value="">
              {language === 'hi' ? 'सभी जोखिम स्तर' : language === 'mr' ? 'सर्व धोका पातळी' : 'All Risk Levels'}
            </option>
            <option value="Critical">{t.riskCritical}</option>
            <option value="High">{t.riskHigh}</option>
            <option value="Medium">{t.riskMedium}</option>
            <option value="Low">{t.riskLow}</option>
          </select>
        </div>
      </div>

      {/* Active Filter Badges and Reset (Appears only when filter active) */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t.activeFilters}:</span>
            {filters.state && (
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-lg text-xs font-semibold border border-slate-200">
                {getLocalizedState(filters.state, language)}
                <button
                  onClick={() => onFilterChange({ state: '', district: '' })}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                  aria-label="Remove state filter"
                >
                  ×
                </button>
              </span>
            )}
            {filters.district && (
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-lg text-xs font-semibold border border-slate-200">
                {filters.district}
                <button
                  onClick={() => onFilterChange({ district: '' })}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                  aria-label="Remove district filter"
                >
                  ×
                </button>
              </span>
            )}
            {filters.department && (
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-lg text-xs font-semibold border border-slate-200 max-w-xs truncate">
                {getLocalizedDepartment(filters.department, language)}
                <button
                  onClick={() => onFilterChange({ department: '' })}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                  aria-label="Remove department filter"
                >
                  ×
                </button>
              </span>
            )}
            {filters.priority && (
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-lg text-xs font-semibold border border-slate-200">
                {filters.priority}
                <button
                  onClick={() => onFilterChange({ priority: '' })}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                  aria-label="Remove priority filter"
                >
                  ×
                </button>
              </span>
            )}
            {filters.status && (
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-lg text-xs font-semibold border border-slate-200">
                {filters.status}
                <button
                  onClick={() => onFilterChange({ status: '' })}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                  aria-label="Remove status filter"
                >
                  ×
                </button>
              </span>
            )}
            {filters.riskLevel && (
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-lg text-xs font-semibold border border-slate-200">
                {filters.riskLevel}
                <button
                  onClick={() => onFilterChange({ riskLevel: '' })}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                  aria-label="Remove risk level filter"
                >
                  ×
                </button>
              </span>
            )}
          </div>

          <button
            onClick={onReset}
            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 font-bold text-xs py-1 px-2.5 rounded-lg hover:bg-slate-100 transition-colors ml-auto cursor-pointer"
          >
            <RotateCcw size={12} />
            {t.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
};

