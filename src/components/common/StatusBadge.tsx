import React from 'react';
import { PriorityLevel, CaseStatus, SLAStatus, RiskLevel, SentimentType } from '../../types';
import { AppLanguage, TRANSLATIONS } from '../../utils/translations';

interface StatusBadgeProps {
  type: 'priority' | 'status' | 'sla' | 'risk' | 'sentiment';
  value: PriorityLevel | CaseStatus | SLAStatus | RiskLevel | SentimentType | string;
  size?: 'sm' | 'md' | 'lg';
  language?: AppLanguage;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  type,
  value,
  size = 'sm',
  language = 'en',
}) => {
  const t = TRANSLATIONS[language];

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 rounded-lg',
    md: 'text-xs px-2.5 py-1 rounded-lg font-medium',
    lg: 'text-sm px-3 py-1.5 rounded-lg font-medium',
  }[size];

  if (type === 'priority') {
    switch (value) {
      case 'Critical':
        return (
          <span className={`inline-flex items-center gap-1 bg-red-50 text-red-700 border border-red-200 font-semibold ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
            {t.priorityCritical}
          </span>
        );
      case 'High':
        return (
          <span className={`inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 font-medium ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
            {t.priorityHigh}
          </span>
        );
      case 'Medium':
        return (
          <span className={`inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 font-medium ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            {t.priorityMedium}
          </span>
        );
      case 'Low':
        return (
          <span className={`inline-flex items-center gap-1 bg-slate-50 text-slate-600 border border-slate-200 font-normal ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
            {t.priorityLow}
          </span>
        );
      default:
        return <span className={`bg-slate-100 text-slate-700 ${sizeClasses}`}>{value}</span>;
    }
  }

  if (type === 'sla') {
    switch (value) {
      case 'On Track':
        return (
          <span className={`inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            {t.slaOnTrack}
          </span>
        );
      case 'At Risk':
        return (
          <span className={`inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 font-medium ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            {t.slaAtRisk}
          </span>
        );
      case 'Critical':
        return (
          <span className={`inline-flex items-center gap-1 bg-orange-50 text-orange-800 border border-orange-200 font-semibold ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
            {t.slaCritical}
          </span>
        );
      case 'Breached':
        return (
          <span className={`inline-flex items-center gap-1 bg-rose-100 text-rose-800 border border-rose-300 font-bold ${sizeClasses}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
            {t.slaBreached}
          </span>
        );
      default:
        return <span className={`bg-slate-100 text-slate-700 ${sizeClasses}`}>{value}</span>;
    }
  }

  if (type === 'risk') {
    switch (value) {
      case 'Critical':
        return (
          <span className={`inline-flex items-center gap-1 bg-red-100 text-red-800 border border-red-300 font-semibold ${sizeClasses}`}>
            {t.riskCritical}
          </span>
        );
      case 'High':
        return (
          <span className={`inline-flex items-center gap-1 bg-orange-50 text-orange-800 border border-orange-200 font-medium ${sizeClasses}`}>
            {t.riskHigh}
          </span>
        );
      case 'Medium':
        return (
          <span className={`inline-flex items-center gap-1 bg-yellow-50 text-yellow-800 border border-yellow-200 font-medium ${sizeClasses}`}>
            {t.riskMedium}
          </span>
        );
      case 'Low':
        return (
          <span className={`inline-flex items-center gap-1 bg-slate-50 text-slate-700 border border-slate-200 font-normal ${sizeClasses}`}>
            {t.riskLow}
          </span>
        );
      default:
        return <span className={`bg-slate-100 text-slate-700 ${sizeClasses}`}>{value}</span>;
    }
  }

  if (type === 'sentiment') {
    switch (value) {
      case 'Positive':
        return <span className={`inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium ${sizeClasses}`}>Positive</span>;
      case 'Neutral':
        return <span className={`inline-flex items-center gap-1 bg-slate-100 text-slate-700 border border-slate-200 font-medium ${sizeClasses}`}>Neutral</span>;
      case 'Negative':
        return <span className={`inline-flex items-center gap-1 bg-rose-50 text-rose-700 border border-rose-200 font-medium ${sizeClasses}`}>Negative</span>;
      default:
        return <span className={`bg-slate-100 text-slate-700 ${sizeClasses}`}>{value}</span>;
    }
  }

  // Case Status
  switch (value) {
    case 'Registered':
      return <span className={`inline-flex items-center bg-slate-100 text-slate-700 border border-slate-200 font-medium ${sizeClasses}`}>{t.statusRegistered}</span>;
    case 'Under Review':
      return <span className={`inline-flex items-center bg-slate-100 text-slate-800 border border-slate-300 font-medium ${sizeClasses}`}>{t.statusUnderReview}</span>;
    case 'Investigation':
      return <span className={`inline-flex items-center bg-slate-100 text-slate-800 border border-slate-300 font-medium ${sizeClasses}`}>{t.statusInvestigation}</span>;
    case 'Action Taken':
      return <span className={`inline-flex items-center bg-slate-100 text-slate-900 border border-slate-200 font-medium ${sizeClasses}`}>{t.statusActionTaken}</span>;
    case 'Resolved':
      return <span className={`inline-flex items-center bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold ${sizeClasses}`}>{t.statusResolved}</span>;
    case 'Appealed':
      return <span className={`inline-flex items-center bg-amber-50 text-amber-800 border border-amber-300 font-semibold ${sizeClasses}`}>{t.statusAppealed}</span>;
    case 'Closed':
      return <span className={`inline-flex items-center bg-slate-100 text-slate-600 border border-slate-200 font-normal ${sizeClasses}`}>{t.statusClosed}</span>;
    default:
      return <span className={`bg-slate-100 text-slate-700 ${sizeClasses}`}>{value}</span>;
  }
};
