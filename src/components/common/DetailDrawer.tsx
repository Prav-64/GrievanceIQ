import React, { useState } from 'react';
import {
  X,
  Clock,
  User,
  MapPin,
  Send,
  CheckCircle,
  FileText,
  Sparkles,
  Phone,
  Mail,
  AlertTriangle,
  RotateCcw,
  Bot,
  Layers,
  Copy,
  Check,
  ShieldCheck,
  TrendingUp,
  FileCheck
} from 'lucide-react';
import { GrievanceRecord } from '../../types';
import { StatusBadge } from './StatusBadge';
import {
  AppLanguage,
  TRANSLATIONS,
  getLocalizedCategory,
  getLocalizedDepartment,
  getLocalizedState
} from '../../utils/translations';

interface DetailDrawerProps {
  grievance: GrievanceRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange?: (id: string, newStatus: GrievanceRecord['status']) => void;
  onAssignAction?: (id: string, actionNote: string) => void;
  language?: AppLanguage;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({
  grievance,
  isOpen,
  onClose,
  onStatusChange,
  onAssignAction,
  language = 'en',
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline' | 'nlp' | 'actions'>('overview');
  const [actionNote, setActionNote] = useState('');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [isCopiedDraft, setIsCopiedDraft] = useState(false);

  if (!isOpen || !grievance) return null;

  const handleTakeAction = (type: string) => {
    if (type === 'resolve') {
      onStatusChange?.(grievance.id, 'Resolved');
      setActionFeedback(t.markResolved);
    } else if (type === 'escalate') {
      onStatusChange?.(grievance.id, 'Investigation');
      setActionFeedback(t.escalate);
    } else if (type === 'reopen') {
      onStatusChange?.(grievance.id, 'Under Review');
      setActionFeedback(t.reopen);
    }
    setTimeout(() => setActionFeedback(null), 4000);
  };

  const handleCustomActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionNote.trim()) return;
    onAssignAction?.(grievance.id, actionNote);
    setActionFeedback(`${t.directExecutiveAction}: "${actionNote}"`);
    setActionNote('');
    setTimeout(() => setActionFeedback(null), 4000);
  };

  const handleUseDraft = (draftText: string) => {
    setActionNote(draftText);
    setActiveTab('actions');
    setActionFeedback(language === 'hi' ? 'मसौदा कार्रवाई बॉक्स में स्थानांतरित किया गया' : language === 'mr' ? 'मसुदा कृती बॉक्समध्ये लोड केला' : 'Draft loaded into directive box');
    setTimeout(() => setActionFeedback(null), 3000);
  };

  const copyDraftToClipboard = (text: string) => {
    navigator.clipboard?.writeText(text);
    setIsCopiedDraft(true);
    setTimeout(() => setIsCopiedDraft(false), 2000);
  };

  // Localized AI Draft generator
  const generatedAiDraft = language === 'hi'
    ? `पंजीकरण सं: ${grievance.registrationNumber} के संदर्भ में, संबंधित नोडल अधिकारी को निर्देश दिया जाता है कि वे शिकायतकर्ता ${grievance.citizenName} के मामले की त्वरित जांच कर 48 घंटों के भीतर अनुपालन रिपोर्ट प्रस्तुत करें।`
    : language === 'mr'
    ? `नोंदणी क्रमांक: ${grievance.registrationNumber} संदर्भात, संबंधित नोडल अधिकाऱ्यांनी तक्रारदार ${grievance.citizenName} यांच्या तक्रारीची चौकशी करून ४८ तासांत अहवाल सादर करावा.`
    : `With reference to Docket ${grievance.registrationNumber}, the designated Nodal Officer is directed to verify the grievance submitted by ${grievance.citizenName} and submit an expedited compliance report within 48 hours.`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-200">
              <FileText size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-sm font-bold text-white tracking-wider">
                  {grievance.registrationNumber}
                </span>
                <StatusBadge type="priority" value={grievance.priority} language={language} />
                <StatusBadge type="sla" value={grievance.slaStatus} language={language} />
              </div>
              <p className="text-xs text-slate-300 truncate max-w-md mt-0.5">
                {grievance.subject}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-slate-200 bg-slate-50/80 px-6 text-xs font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-3 border-b-2 font-semibold transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'border-slate-900 text-slate-900 bg-white shadow-2xs -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.overviewTab}
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`py-3 px-3 border-b-2 font-semibold transition-colors cursor-pointer ${
              activeTab === 'timeline'
                ? 'border-slate-900 text-slate-900 bg-white shadow-2xs -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.timelineTab}
          </button>
          <button
            onClick={() => setActiveTab('nlp')}
            className={`py-3 px-3 border-b-2 font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
              activeTab === 'nlp'
                ? 'border-slate-900 text-slate-900 bg-white shadow-2xs -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles size={13} className="text-slate-900" />
            {t.aiNlpTab}
          </button>
          <button
            onClick={() => setActiveTab('actions')}
            className={`py-3 px-3 border-b-2 font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
              activeTab === 'actions'
                ? 'border-slate-900 text-slate-900 bg-white shadow-2xs -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.actionsTab}
          </button>
        </div>

        {/* Feedback banner */}
        {actionFeedback && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-2.5 text-xs text-emerald-800 flex items-center gap-2 animate-in fade-in">
            <CheckCircle size={14} className="text-emerald-600 shrink-0" />
            <span>{actionFeedback}</span>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: CASE OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              {/* Quick Status Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <div>
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider">{t.thStatus}</span>
                  <div className="mt-1">
                    <StatusBadge type="status" value={grievance.status} size="md" language={language} />
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider">{t.slaWindow}</span>
                  <div className="mt-1 flex items-center gap-1 text-xs font-bold text-slate-900 font-mono">
                    <Clock size={13} className="text-amber-600" />
                    {grievance.slaRemainingMinutes > 0
                      ? `${Math.floor(grievance.slaRemainingMinutes / 60)}h ${grievance.slaRemainingMinutes % 60}m`
                      : 'BREACHED'}
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider">{t.thRiskLevel}</span>
                  <div className="mt-1">
                    <StatusBadge type="risk" value={grievance.predictedRisk} size="md" language={language} />
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider">{t.thSentiment}</span>
                  <div className="mt-1">
                    <StatusBadge type="sentiment" value={grievance.sentiment} size="md" language={language} />
                  </div>
                </div>
              </div>

              {/* Grievance Statement */}
              <div className="border border-slate-200/80 rounded-2xl p-4 bg-white shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {t.grievanceStatement}
                </h4>
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  {grievance.subject}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  {grievance.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-500">
                  <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
                    {t.thCategory}: {getLocalizedCategory(grievance.category, language)}
                  </span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
                    {t.registeredDate}: {grievance.createdDate}
                  </span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
                    {t.lastUpdated}: {grievance.lastUpdated}
                  </span>
                </div>
              </div>

              {/* Citizen Details & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-slate-200/80 rounded-2xl p-4 bg-white shadow-2xs">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                    <User size={14} className="text-slate-700" />
                    {t.complainantDetails}
                  </h4>
                  <p className="text-xs font-bold text-slate-900">{grievance.citizenName}</p>
                  <div className="mt-2 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Phone size={12} className="text-slate-400" />
                      <span>{grievance.citizenPhone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail size={12} className="text-slate-400" />
                      <span className="truncate">{grievance.citizenEmail}</span>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200/80 rounded-2xl p-4 bg-white shadow-2xs">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                    <MapPin size={14} className="text-slate-700" />
                    {t.administrativeJurisdiction}
                  </h4>
                  <p className="text-xs font-bold text-slate-900">
                    {grievance.district}, {getLocalizedState(grievance.state, language)}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {getLocalizedDepartment(grievance.department, language)}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{grievance.subDepartment}</p>
                </div>
              </div>

              {/* Assigned Officer */}
              <div className="border border-slate-200/80 rounded-2xl p-4 bg-white shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  {t.designatedNodalOfficer}
                </h4>
                <div className="flex items-center gap-3">
                  <img
                    src={grievance.assignedOfficer.avatar}
                    alt={grievance.assignedOfficer.name}
                    className="w-10 h-10 rounded-full border border-slate-200 object-cover"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900">{grievance.assignedOfficer.name}</p>
                    <p className="text-[11px] text-slate-600">{grievance.assignedOfficer.designation}</p>
                    <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-500">
                      <span>{grievance.assignedOfficer.email}</span>
                      <span>•</span>
                      <span>{grievance.assignedOfficer.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: AUDIT TIMELINE */}
          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <div className="relative border-l-2 border-slate-200 ml-4 space-y-6 py-2">
                {grievance.timeline.map((event, idx) => (
                  <div key={event.id || idx} className="relative pl-6">
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-white shadow-2xs" />
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">{event.stage}</span>
                        <span className="font-mono text-[10px] text-slate-400">{event.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{event.description}</p>
                      <div className="pt-1.5 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-200/50 mt-1">
                        <span className="font-medium">{event.actor}</span>
                        {event.statusChange && (
                          <span className="font-bold text-slate-800">{event.statusChange}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: AI NLP INSIGHTS */}
          {activeTab === 'nlp' && (
            <div className="space-y-5">
              {/* Top AI Score Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold">ML Priority Score</span>
                    <Sparkles size={14} className="text-amber-600" />
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-bold text-slate-900 text-xl font-mono">
                      {grievance.mlPriorityScore?.totalScore.toFixed(3) || (grievance.predictedRiskScore / 100).toFixed(3)}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800">
                      {grievance.mlPriorityScore?.priorityStatus || grievance.predictedRisk}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 font-mono">
                    Formula: 0.50·U + 0.35·E + 0.15·S
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold">{t.thSentiment}</span>
                    <Bot size={14} className="text-slate-700" />
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-bold text-slate-900 text-xl font-mono">{grievance.sentimentScore}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                      {grievance.sentiment}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2">
                    {language === 'hi' ? 'नागरिक असंतोष सूचकांक' : language === 'mr' ? 'नागरिक असंतोष निर्देशांक' : 'Gemini Sentiment Severity (S)'}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold">{t.slaWindow}</span>
                    <Clock size={14} className="text-amber-600" />
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-bold text-slate-900 text-xl font-mono">
                      {grievance.slaRemainingMinutes > 0 ? `${Math.floor(grievance.slaRemainingMinutes / 60)}h` : '0h'}
                    </span>
                    <span className="text-xs text-slate-600">
                      {grievance.slaRemainingMinutes > 0 ? `${grievance.slaRemainingMinutes % 60}m` : 'Breached'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2">
                    {t.slaTarget}: 7 {t.daysRemaining}
                  </p>
                </div>
              </div>

              {/* Tri-Factor U-S-E Breakdown Bar */}
              <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold font-mono text-xs">Σ Tri-Factor ML Parameters</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">20k Dataset Trained</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700">
                    <span className="text-[10px] text-slate-400 block uppercase">U (Urgency 50%)</span>
                    <span className="text-base font-bold text-amber-300">
                      {grievance.mlPriorityScore?.uTemporalUrgency.toFixed(2) || (grievance.priority === 'Critical' ? '0.90' : '0.65')}
                    </span>
                  </div>
                  <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700">
                    <span className="text-[10px] text-slate-400 block uppercase">E (Density 35%)</span>
                    <span className="text-base font-bold text-amber-300">
                      {grievance.mlPriorityScore?.eSpatialDensity.toFixed(2) || '0.85'}
                    </span>
                  </div>
                  <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700">
                    <span className="text-[10px] text-slate-400 block uppercase">S (Sentiment 15%)</span>
                    <span className="text-base font-bold text-amber-300">
                      {grievance.mlPriorityScore?.sSentimentSeverity.toFixed(2) || Math.abs(grievance.sentimentScore).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Smart NLP Dynamic Routing & Misrouting Protection */}
              {grievance.mlPriorityScore?.smartRouting && (
                <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={16} className="text-emerald-700" />
                      <h5 className="text-xs font-bold text-emerald-950">
                        Smart Dynamic NLP Routing Protection
                      </h5>
                    </div>
                    <span className="text-[10px] font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-mono">
                      {grievance.mlPriorityScore.smartRouting.routingConfidencePct}% NLP Match
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-xl border border-emerald-100 space-y-1">
                      <span className="text-[10px] font-bold text-rose-700 uppercase block">❌ Pre-Mapped Path</span>
                      <p className="font-semibold text-slate-800">{grievance.mlPriorityScore.smartRouting.premappedDepartment}</p>
                      <p className="text-[11px] text-slate-500">Officer: {grievance.mlPriorityScore.smartRouting.premappedOfficer}</p>
                      <p className="text-[10px] text-rose-600 font-mono">Avg Latency: {grievance.mlPriorityScore.smartRouting.premappedAvgLatencyDays} Days</p>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-emerald-200 space-y-1">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase block">✅ AI NLP Optimized Path</span>
                      <p className="font-bold text-slate-900">{grievance.mlPriorityScore.smartRouting.aiRecommendedDepartment}</p>
                      <p className="text-[11px] text-slate-700 font-medium">Officer: {grievance.mlPriorityScore.smartRouting.aiRecommendedOfficer}</p>
                      <p className="text-[10px] text-emerald-700 font-mono font-bold">Estimated Turnaround: {grievance.mlPriorityScore.smartRouting.aiEstimatedResolutionDays} Days</p>
                    </div>
                  </div>

                  <p className="text-[11px] text-emerald-900 bg-white p-2.5 rounded-xl border border-emerald-200/80 leading-relaxed">
                    <strong>NLP Dispatch Rationale:</strong> {grievance.mlPriorityScore.smartRouting.routingReason}
                  </p>
                </div>
              )}

              {/* Systemic Root Cause & Recurring Issue Detective */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                  <AlertTriangle size={14} className="text-amber-600" />
                  <span>Recurring Issue & Root Cause Detective</span>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed font-medium bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  {grievance.mlPriorityScore?.rootCauseAnalysis || grievance.recommendedAction}
                </p>
              </div>

              {/* Extracted Keywords & Entities */}
              {grievance.sentimentKeywords && grievance.sentimentKeywords.length > 0 && (
                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'hi' ? 'निकाले गए प्रमुख शब्द (Keywords)' : language === 'mr' ? 'शोधलेले मुख्य शब्द (Keywords)' : 'Extracted Entities & Keywords'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {grievance.sentimentKeywords.map((kw, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-lg border border-slate-200 font-medium">
                        #{kw}
                      </span>
                    ))}
                    <span className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-lg border border-slate-200 font-medium">
                      #{grievance.district}
                    </span>
                    <span className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-lg border border-slate-200 font-medium">
                      #{getLocalizedCategory(grievance.category, language)}
                    </span>
                  </div>
                </div>
              )}

              {/* AI Suggested Official Draft Directive */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCheck size={15} className="text-slate-900" />
                    <h5 className="text-xs font-bold text-slate-900">
                      {language === 'hi' ? 'एआई-जनरेटेड आधिकारिक मसौदा निर्देश' : language === 'mr' ? 'एआय-निर्मित शासकीय मसुदा आदेश' : 'AI-Generated Official Directive Draft'}
                    </h5>
                  </div>
                  <button
                    onClick={() => copyDraftToClipboard(generatedAiDraft)}
                    className="text-[11px] font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200 cursor-pointer shadow-2xs"
                  >
                    {isCopiedDraft ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                    <span>{isCopiedDraft ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 font-mono leading-relaxed">
                  {generatedAiDraft}
                </p>
                <div className="flex justify-end">
                  <button
                    onClick={() => handleUseDraft(generatedAiDraft)}
                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                  >
                    <Send size={12} />
                    <span>{language === 'hi' ? 'कार्रवाई में प्रयोग करें' : language === 'mr' ? 'कृतीमध्ये वापरा' : 'Load Into Action Plan'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DIRECT ACTION */}
          {activeTab === 'actions' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  {t.directExecutiveAction}
                </h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleTakeAction('resolve')}
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {t.markResolved}
                  </button>
                  <button
                    onClick={() => handleTakeAction('escalate')}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {t.escalate}
                  </button>
                  <button
                    onClick={() => handleTakeAction('reopen')}
                    className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {t.reopen}
                  </button>
                </div>

                <form onSubmit={handleCustomActionSubmit} className="pt-3 border-t border-slate-200 space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase">
                    {t.logOfficialNote}
                  </label>
                  <textarea
                    value={actionNote}
                    onChange={(e) => setActionNote(e.target.value)}
                    placeholder={t.logNotePlaceholder}
                    rows={3}
                    className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send size={13} />
                    <span>{t.saveDirective}</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

