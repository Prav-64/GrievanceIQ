import React, { useState } from 'react';
import {
  TrendingUp,
  MapPin,
  FileText,
  Calendar,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';
import { IndiaMap } from '../components/common/IndiaMap';
import {
  STATES_DATA,
  RECOMMENDATIONS_DATA,
} from '../data/mockData';
import { GrievanceRecord, StateMetric } from '../types';
import { AppLanguage, TRANSLATIONS } from '../utils/translations';

interface ExecutiveOverviewProps {
  onSelectGrievance: (grv: GrievanceRecord) => void;
  grievances: GrievanceRecord[];
  onNavigateTab: (tab: any) => void;
  language?: AppLanguage;
}

export const ExecutiveOverview: React.FC<ExecutiveOverviewProps> = ({
  onSelectGrievance,
  grievances,
  onNavigateTab,
  language = 'en',
}) => {
  const t = TRANSLATIONS[language];
  const [mapLayer, setMapLayer] = useState<'pending' | 'sla' | 'sentiment' | 'hotspots' | 'volume'>('pending');
  const [selectedState, setSelectedState] = useState<StateMetric | null>(null);

  // Today's formatted date
  const todayDateStr = new Date().toLocaleDateString(language === 'hi' || language === 'mr' ? 'hi-IN' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* 1. Welcoming Hero Title and Proper Readable Location */}
      <div className="space-y-1 pt-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {t.welcomeExecutive}
        </h1>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
          <MapPin size={14} className="text-slate-500" />
          <span>{t.locationName}</span>
        </div>
      </div>

      {/* 2. Main Two-Column Row: Left 8-col Map card + Right 4-col 2 clean Metric Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8-Column: Clean Card with Leaflet Map */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              {t.nationalOverview}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigateTab('maps')}
                className="text-xs text-slate-700 font-semibold hover:text-slate-950 flex items-center gap-1 cursor-pointer"
              >
                {t.deepDiveGis} <ArrowUpRight size={13} />
              </button>
            </div>
          </div>

          {/* Leaflet Map Embed with Backlog, SLA, and Hotspot Layers */}
          <IndiaMap
            states={STATES_DATA}
            activeLayer={mapLayer}
            onLayerChange={setMapLayer}
            selectedState={selectedState}
            onSelectState={setSelectedState}
            language={language}
          />
        </div>

        {/* Right 4-Column: 2 Clean Minimalist Metric Cards */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Top Metric Card: SLA Resolution Rate */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#15803d] flex items-center justify-center">
                  <TrendingUp size={22} className="text-[#15803d]" />
                </div>
                <span className="text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full">
                  {t.targetMet}
                </span>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-extrabold text-[#15803d] tracking-tight">
                  88.6%
                </div>
                <p className="text-sm font-semibold text-slate-600">
                  {t.slaResolutionRate}
                </p>
              </div>
            </div>

            <div className="space-y-2 mt-6">
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-[#15803d] h-2.5 rounded-full transition-all duration-500"
                  style={{ width: '88.6%' }}
                />
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {t.statutoryCompliance}
              </p>
            </div>
          </div>

          {/* Bottom Metric Card: Total Disposals Volume */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <FileText size={22} className="text-amber-600" />
                </div>
                <span className="text-xs font-bold px-3 py-1 bg-amber-100 text-amber-800 rounded-full">
                  {t.highVolume}
                </span>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-extrabold text-slate-900 tracking-tight font-mono">
                  1,25,456
                </div>
                <p className="text-sm font-semibold text-slate-600">
                  {t.citizenRedressals}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                {t.quarterGrowth}
              </span>
              <button
                onClick={() => onNavigateTab('grievances')}
                className="text-xs text-[#15803d] hover:text-[#166534] font-bold cursor-pointer flex items-center gap-1"
              >
                <span>{t.viewRegistry}</span>
                <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Section: "Today's Action Plan" / Recommendations */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              {t.todaysActionPlan}
            </h3>
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
              {RECOMMENDATIONS_DATA.length} {t.activeTasks}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
            <Calendar size={14} />
            <span>{todayDateStr}</span>
          </div>
        </div>

        {/* 3 Clean Priority Cards in Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {RECOMMENDATIONS_DATA.slice(0, 3).map((rec, index) => {
            const colors = [
              { bg: 'bg-rose-50/60', border: 'border-rose-100', text: 'text-rose-900', badge: 'bg-rose-100 text-rose-800' },
              { bg: 'bg-amber-50/60', border: 'border-amber-100', text: 'text-amber-900', badge: 'bg-amber-100 text-amber-800' },
              { bg: 'bg-slate-100/70', border: 'border-slate-200', text: 'text-slate-900', badge: 'bg-slate-200 text-slate-800' },
            ][index % 3];

            // Localize recommendation texts
            let recTitle: string = rec.title;
            let recReason: string = rec.reason;
            let recCategory: string = rec.category;
            let recImpact: string = rec.impact;
            let recDept: string = rec.affectedDepartment;

            if (language === 'hi') {
              recImpact = rec.impact === 'High' ? 'उच्च' : rec.impact === 'Critical' ? 'अति-गंभीर' : 'मध्यम';
              if (rec.id === 'rec-1') {
                recTitle = 'पुणे जिले में राष्ट्रीय राजमार्ग-48 भूमि मुआवजा वितरण में तेजी लाएं';
                recReason = '18,420 लंबित दावों में औसत 14.2 दिन का विलंब है, जिससे जन असंतोष बढ़ रहा है।';
                recCategory = 'गंभीर मुदत जोखिम';
                recDept = 'सड़क परिवहन एवं राजमार्ग मंत्रालय (NHAI)';
              } else if (rec.id === 'rec-2') {
                recTitle = 'मनरेगा लाभार्थियों के आधार भुगतान ब्रिज (ABPS) विफलता का तत्काल समाधान करें';
                recReason = 'बैंक सर्वर टाइमआउट के कारण 64% मजदूरी भुगतान में विलंब हो रहा है।';
                recCategory = 'वैधानिक अनुपालन';
                recDept = 'ग्रामीण विकास विभाग';
              } else if (rec.id === 'rec-3') {
                recTitle = 'सौर ऊर्जा नेट-मीटरिंग के लिए विशेष उपभोक्ता निवारण कार्यबल नियुक्त करें';
                recReason = 'पीएम सूर्य घर योजना के तहत 32% सब्सिडी आवेदनों में भारी वृद्धि दर्ज की गई है।';
                recCategory = 'भार प्रबंधन';
                recDept = 'विद्युत मंत्रालय व डिस्कॉम्स';
              }
            } else if (language === 'mr') {
              recImpact = rec.impact === 'High' ? 'उच्च' : rec.impact === 'Critical' ? 'अति-तातडीचे' : 'मध्यम';
              if (rec.id === 'rec-1') {
                recTitle = 'पुणे जिल्ह्यातील राष्ट्रीय महामार्ग-४८ भूसंपादन भरपाई वाटप त्वरित करा';
                recReason = '१८,४२० प्रलंबित दाव्यांमध्ये सरासरी १४.२ दिवसांचा विलंब आहे, त्वरित निपटारा आवश्यक.';
                recCategory = 'अति-गंभीर मुदत धोका';
                recDept = 'रस्ते वाहतूक व महामार्ग मंत्रालय (NHAI)';
              } else if (rec.id === 'rec-2') {
                recTitle = 'मनरेगा लाभार्थ्यांच्या आधार पेमेंट ब्रिज (ABPS) तांत्रिक बिघाडाचे निराकरण करा';
                recReason = 'बँक सर्व्हर समस्येमुळे ६४% मजुरी वाटपात विलंब होत आहे.';
                recCategory = 'कायदेशीर अनुपालन';
                recDept = 'ग्रामीण विकास विभाग';
              } else if (rec.id === 'rec-3') {
                recTitle = 'सौर ऊर्जा नेट-मीटरिंगसाठी विशेष ग्राहक निवारण कृती दल तैनात करा';
                recReason = 'पीएम सूर्य घर योजनेमुळे ३२% अनुदानाच्या अर्जांमध्ये मोठी वाढ झाली आहे.';
                recCategory = 'कार्यभार व्यवस्थापन';
                recDept = 'ऊर्जा मंत्रालय व डिस्कॉम';
              }
            }

            return (
              <div
                key={rec.id}
                onClick={() => onNavigateTab('grievances')}
                className={`p-4 rounded-xl border ${colors.border} ${colors.bg} hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between space-y-3 group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${colors.badge}`}>
                      {recCategory}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {t.impact}: {recImpact}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-slate-700 transition-colors leading-snug">
                    {recTitle}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {recReason}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 text-xs font-semibold text-slate-700">
                  <span className="text-[11px] text-slate-500 font-normal">{recDept}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateTab('grievances');
                    }}
                    className="px-3 py-1.5 bg-[#f5b73d] hover:bg-[#eab308] active:scale-95 text-slate-950 rounded-xl text-xs font-bold shadow-2xs flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <span>{t.takeAction}</span>
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
