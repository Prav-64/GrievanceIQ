import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  Copy,
  Check,
  Sparkles,
  Bot,
  Shield,
  FileText,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  Info,
  Building2,
  MapPin,
  Play,
  Pause,
  Volume2,
  Share2,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Sliders,
  CheckCheck
} from 'lucide-react';
import { GrievanceRecord, CaseStatus } from '../types';
import {
  AppLanguage,
  TRANSLATIONS,
  getLocalizedCategory,
  getLocalizedDepartment,
  getLocalizedState
} from '../utils/translations';
import { MINISTRIES_AND_DEPTS, STATES_DATA } from '../data/mockData';

interface WhatsAppBotIntakeProps {
  onAddGrievance: (newGrievance: GrievanceRecord) => void;
  onSelectGrievance: (grv: GrievanceRecord) => void;
  language?: AppLanguage;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'citizen';
  text: string;
  timestamp: string;
  detectedLang?: string;
  duration?: string;
  isAudioWaveform?: boolean;
  docketDraft?: {
    regNumber: string;
    ministry: string;
    department: string;
    category: string;
    priority: 'Medium' | 'High' | 'Critical';
    state: string;
    district: string;
    citizenName: string;
    subject: string;
    summary: string;
    isVerified?: boolean;
    uScore?: number;
    eScore?: number;
    sScore?: number;
    totalScore?: number;
  };
}

export const WhatsAppBotIntake: React.FC<WhatsAppBotIntakeProps> = ({
  onAddGrievance,
  onSelectGrievance,
  language = 'en',
}) => {
  const t = TRANSLATIONS[language];
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Initial messages recreating the authentic conversation from Image 3
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'citizen',
      text: "Hello there , I'm just doing fine. Can I lodge my complaints over here ? Are you listening ?",
      timestamp: 'Aug 11, 2026 • 6:58:58 PM',
      duration: '0:08',
      isAudioWaveform: true,
    },
    {
      id: 'msg-2',
      sender: 'bot',
      text: 'Could you please let us know the specific area of your grievance (e.g., mobile/telecom service, pension, banking, housing, health, utilities, transport, etc.) so we can direct you to the appropriate department?',
      timestamp: 'Aug 11, 2026 • 6:59:09 PM',
      detectedLang: 'English',
      duration: '0:14',
      isAudioWaveform: true,
    },
    {
      id: 'msg-3',
      sender: 'citizen',
      text: 'Currently , nearby my area there is a pond which is locally called the Khadan . and there too much waste is being put in the system . into that pond and it is very dirty. I want to make a complaint so that There is some maintenance done to clean up that pond and regulate the not going garbage inside the pond .',
      timestamp: 'Aug 11, 2026 • 7:00:15 PM',
      duration: '0:30',
      isAudioWaveform: true,
    },
    {
      id: 'msg-4',
      sender: 'bot',
      text: 'I have analyzed your complaint regarding solid waste dumping in the local Khadan pond. I have drafted your official CPGRAMS docket under the Ministry of Housing and Urban Affairs / Panchayati Raj.',
      timestamp: 'Aug 11, 2026 • 7:00:22 PM',
      detectedLang: 'English',
      docketDraft: {
        regNumber: 'DARPG/E/2026/84291',
        ministry: 'Ministry of Housing and Urban Affairs & Panchayati Raj',
        department: 'Urban Local Bodies / Swachh Bharat Mission (Waterbody Cell)',
        category: 'Solid Waste Dumping & Waterbody Degradation',
        priority: 'High',
        state: 'Maharashtra',
        district: 'Pune',
        citizenName: 'Citizen via AI Portal',
        subject: 'Severe garbage dumping and maintenance deficit in local Khadan pond ecosystem',
        summary: 'Citizen requests emergency municipal desludging, barrier installation to prevent illegal garbage dumping, and periodic water quality restoration.',
        isVerified: false,
        uScore: 0.75,
        eScore: 0.82,
        sScore: 0.65,
        totalScore: 0.760,
      },
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recentDockets, setRecentDockets] = useState<GrievanceRecord[]>([]);

  // Custom Complaint Selector state
  const [selectedMinistry, setSelectedMinistry] = useState<string>('Ministry of Road Transport and Highways');
  const [selectedState, setSelectedState] = useState<string>('Maharashtra');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Pune');
  const [customCitizenName, setCustomCitizenName] = useState<string>('Rameshwar Patil');
  const [customComplaintText, setCustomComplaintText] = useState<string>(
    'NH-48 expressway expansion land compensation pending for 14 months despite high court order in Pune district.'
  );
  const [selectedPriority, setSelectedPriority] = useState<'Medium' | 'High' | 'Critical'>('Critical');

  // Auto scroll chat to bottom when messages update
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isSubmitting]);

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    const now = new Date();
    const timeFormatted = `${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'citizen',
      text,
      timestamp: timeFormatted,
      duration: '0:18',
      isAudioWaveform: true,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputVal('');
    setIsSubmitting(true);

    setTimeout(() => {
      processGrievanceResponse(text, timeFormatted);
      setIsSubmitting(false);
    }, 900);
  };

  const processGrievanceResponse = (text: string, timeFormatted: string) => {
    const randNum = Math.floor(10000 + Math.random() * 90000);
    const regNo = `DARPG/E/2026/${randNum}`;

    let min = 'Ministry of Road Transport and Highways';
    let dept = 'National Highways Authority of India (NHAI)';
    let cat = 'Highway Land Compensation Delay';
    let priority: 'High' | 'Critical' | 'Medium' = 'High';
    let uScore = 0.78;
    let eScore = 0.72;
    let sScore = 0.65;

    const lower = text.toLowerCase();
    if (lower.includes('power') || lower.includes('transformer') || lower.includes('meter') || lower.includes('बिजली') || lower.includes('वीज') || lower.includes('light')) {
      min = 'Ministry of Power';
      dept = 'State Electricity Distribution Co. (DISCOM)';
      cat = 'Transformer Failure & Unannounced Outages';
      priority = 'Critical';
      uScore = 0.92;
      eScore = 0.85;
      sScore = 0.80;
    } else if (lower.includes('road') || lower.includes('highway') || lower.includes('pothole') || lower.includes('bridge') || lower.includes('nh-48') || lower.includes('सड़क') || lower.includes('रस्ता')) {
      min = 'Ministry of Road Transport and Highways';
      dept = 'National Highways Authority of India (NHAI)';
      cat = 'Road Repair & Pothole Hazard';
      priority = 'High';
      uScore = 0.84;
      eScore = 0.75;
      sScore = 0.68;
    } else if (lower.includes('kisan') || lower.includes('crop') || lower.includes('farmer') || lower.includes('pm-kisan') || lower.includes('किसान') || lower.includes('शेती')) {
      min = 'Ministry of Agriculture & Farmers Welfare';
      dept = 'Department of Agriculture & Farmers Welfare';
      cat = 'PM-KISAN Scheme eKYC Issue';
      priority = 'Medium';
      uScore = 0.65;
      eScore = 0.60;
      sScore = 0.55;
    } else if (lower.includes('bank') || lower.includes('pension') || lower.includes('fraud') || lower.includes('upi') || lower.includes('बैंक') || lower.includes('पेन्शन')) {
      min = 'Department of Financial Services (Banking)';
      dept = 'Public Sector Banks & Pension Division';
      cat = 'Banking Services & Pension Life Certificate';
      priority = 'High';
      uScore = 0.88;
      eScore = 0.70;
      sScore = 0.74;
    } else if (lower.includes('pond') || lower.includes('garbage') || lower.includes('waste') || lower.includes('drain') || lower.includes('कचरा') || lower.includes('पाणी')) {
      min = 'Ministry of Housing and Urban Affairs & Panchayati Raj';
      dept = 'Urban Local Bodies / Swachh Bharat Mission';
      cat = 'Solid Waste Dumping & Waterbody Degradation';
      priority = 'High';
      uScore = 0.80;
      eScore = 0.85;
      sScore = 0.70;
    }

    const totalScore = +(0.5 * uScore + 0.35 * eScore + 0.15 * sScore).toFixed(3);

    // Detect language simple heuristic
    let detectedLang = 'English';
    if (/[\u0900-\u097F]/.test(text)) {
      detectedLang = language === 'mr' ? 'Marathi' : 'Hindi';
    }

    const botMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'bot',
      text: `I have understood your grievance and analyzed the core issue. Below is the structured draft docket prepared by the CPGRAMS AI engine. Please verify the information to register your official case with the competent officer.`,
      timestamp: timeFormatted,
      detectedLang,
      docketDraft: {
        regNumber: regNo,
        ministry: min,
        department: dept,
        category: cat,
        priority,
        state: selectedState,
        district: selectedDistrict,
        citizenName: customCitizenName,
        subject: text.slice(0, 95) + (text.length > 95 ? '...' : ''),
        summary: text,
        isVerified: false,
        uScore,
        eScore,
        sScore,
        totalScore,
      },
    };

    setMessages((prev) => [...prev, botMsg]);
  };

  const handleVerifyAndSubmit = (draft: NonNullable<ChatMessage['docketDraft']>, messageId: string) => {
    // Mark draft as verified
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id === messageId && m.docketDraft) {
          return {
            ...m,
            docketDraft: { ...m.docketDraft, isVerified: true },
          };
        }
        return m;
      })
    );

    // Create realistic GrievanceRecord
    const newRecord: GrievanceRecord = {
      id: `grv-${Date.now()}`,
      registrationNumber: draft.regNumber,
      citizenName: draft.citizenName || 'Citizen via AI Portal',
      citizenPhone: '+91 98230 44120',
      citizenEmail: 'citizen.portal@gov.in',
      state: draft.state,
      district: draft.district,
      ministry: draft.ministry,
      department: draft.department,
      subDepartment: 'Citizen Grievance Cell',
      category: draft.category,
      subCategory: 'Direct AI Intake Registration',
      subject: draft.subject,
      description: draft.summary,
      status: 'Under Review' as CaseStatus,
      priority: draft.priority,
      predictedRisk: draft.priority === 'Critical' ? 'Critical' : 'Medium',
      predictedRiskScore: Math.round((draft.totalScore || 0.75) * 100),
      slaStatus: 'On Track',
      slaDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      slaRemainingMinutes: 10080,
      createdDate: new Date().toISOString().slice(0, 10),
      lastUpdated: new Date().toISOString().slice(0, 10),
      sentiment: 'Negative',
      sentimentScore: -(draft.sScore || 0.6),
      sentimentKeywords: ['dumping', 'delay', 'urgent', draft.district.toLowerCase()],
      prematureClosureRisk: false,
      appealCount: 0,
      recommendedAction: `Forward immediately to ${draft.department} Nodal Officer for on-site verification and compliance report within statutory SLA.`,
      assignedOfficer: {
        name: 'Dr. Rajiv Gauba, IAS',
        designation: 'Executive Nodal Officer',
        email: 'nodal.cpgrams@gov.in',
        phone: '+91 11 2309 2000',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      },
      timeline: [
        {
          id: `tl-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 10),
          stage: 'CPGRAMS AI Portal Intake',
          actor: 'CPGRAMS AI Co-pilot',
          role: 'Automated Verified Intake Gateway',
          description: `Citizen submitted grievance via AI chatbot. Categorized and verified under ${draft.ministry} -> ${draft.department}.`,
          statusChange: 'Under Review',
        },
      ],
      mlPriorityScore: {
        uTemporalUrgency: draft.uScore || 0.8,
        eSpatialDensity: draft.eScore || 0.75,
        sSentimentSeverity: draft.sScore || 0.65,
        totalScore: draft.totalScore || 0.76,
        priorityStatus: draft.priority === 'Critical' ? 'Very High' : 'High',
        suggestedAction: 'Statutory 7-day resolution window. Real-time alert dispatched to Nodal Officer.',
        rootCauseAnalysis: `High spatial concentration of similar complaints in ${draft.district} indicates systemic infrastructure bottleneck.`,
        detectedAnomaly: false,
        geminiSentimentKeywords: ['Urgent', 'Public Risk', 'Immediate Resolution Needed'],
        smartRouting: {
          isMisroutedOriginally: true,
          premappedDepartment: 'General Administrative Cell',
          premappedOfficer: 'Desk Officer (General)',
          premappedAvgLatencyDays: 14.8,
          aiRecommendedDepartment: draft.department,
          aiRecommendedOfficer: 'Dr. Rajiv Gauba, IAS (Executive Nodal Officer)',
          aiEstimatedResolutionDays: 4.2,
          routingConfidencePct: 96,
          routingReason: 'NLP topic extraction isolated key environmental/municipal entities for direct dispatch.',
        },
      },
    };

    onAddGrievance(newRecord);
    setRecentDockets((prev) => [newRecord, ...prev]);

    // Send confirmation message
    const now = new Date();
    const timeFormatted = `${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;

    const confirmMsg: ChatMessage = {
      id: `msg-${Date.now() + 2}`,
      sender: 'bot',
      text: `🎉 Docket ${draft.regNumber} has been officially registered on CPGRAMS! It has been dispatched to ${draft.department} with a statutory SLA turnaround of 7 days. You can view the live progress in your CRM dashboard.`,
      timestamp: timeFormatted,
      detectedLang: 'English',
    };

    setMessages((prev) => [...prev, confirmMsg]);
  };

  const resetConversation = () => {
    setMessages([
      {
        id: 'msg-1',
        sender: 'citizen',
        text: "Hello there , I'm just doing fine. Can I lodge my complaints over here ? Are you listening ?",
        timestamp: 'Aug 11, 2026 • 6:58:58 PM',
        duration: '0:08',
        isAudioWaveform: true,
      },
      {
        id: 'msg-2',
        sender: 'bot',
        text: 'Could you please let us know the specific area of your grievance (e.g., mobile/telecom service, pension, banking, housing, health, utilities, transport, etc.) so we can direct you to the appropriate department?',
        timestamp: 'Aug 11, 2026 • 6:59:09 PM',
        detectedLang: 'English',
        duration: '0:14',
        isAudioWaveform: true,
      },
      {
        id: 'msg-3',
        sender: 'citizen',
        text: 'Currently , nearby my area there is a pond which is locally called the Khadan . and there too much waste is being put in the system . into that pond and it is very dirty. I want to make a complaint so that There is some maintenance done to clean up that pond and regulate the not going garbage inside the pond .',
        timestamp: 'Aug 11, 2026 • 7:00:15 PM',
        duration: '0:30',
        isAudioWaveform: true,
      },
      {
        id: 'msg-4',
        sender: 'bot',
        text: 'I have analyzed your complaint regarding solid waste dumping in the local Khadan pond. I have drafted your official CPGRAMS docket under the Ministry of Housing and Urban Affairs / Panchayati Raj.',
        timestamp: 'Aug 11, 2026 • 7:00:22 PM',
        detectedLang: 'English',
        docketDraft: {
          regNumber: 'DARPG/E/2026/84291',
          ministry: 'Ministry of Housing and Urban Affairs & Panchayati Raj',
          department: 'Urban Local Bodies / Swachh Bharat Mission (Waterbody Cell)',
          category: 'Solid Waste Dumping & Waterbody Degradation',
          priority: 'High',
          state: 'Maharashtra',
          district: 'Pune',
          citizenName: 'Citizen via AI Portal',
          subject: 'Severe garbage dumping and maintenance deficit in local Khadan pond ecosystem',
          summary: 'Citizen requests emergency municipal desludging, barrier installation to prevent illegal garbage dumping, and periodic water quality restoration.',
          isVerified: false,
          uScore: 0.75,
          eScore: 0.82,
          sScore: 0.65,
          totalScore: 0.760,
        },
      },
    ]);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Header & Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#15803d] text-white flex items-center justify-center shadow-xs">
            <Bot size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-tight">
              CPGRAMS Multilingual AI Grievance Assistant
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Intelligent conversational ingestion calibrated with 20,000 empirical government records
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetConversation}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <RotateCcw size={13} />
            <span>Reset Demo Dialogue</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Authentic Chat Interface Matching Image 3 (7-8 cols) */}
        <div className="lg:col-span-8 bg-slate-900/5 rounded-3xl border border-slate-300 shadow-lg overflow-hidden flex flex-col h-[740px] relative">
          {/* Authentic Scenic Rural Background Watermark / Header */}
          <div className="bg-gradient-to-r from-[#15803d] via-[#166534] to-[#0f5132] text-white px-5 py-3.5 flex items-center justify-between shadow-xs z-10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-white">
                <Shield size={18} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold leading-tight">CPGRAMS AI Portal</h3>
                  <span className="text-[10px] bg-emerald-400/30 text-emerald-100 font-bold px-2 py-0.2 rounded-full border border-emerald-300/40">
                    Active
                  </span>
                </div>
                <p className="text-[11px] text-emerald-100/90">Government of India • Ministry of Personnel & PG</p>
              </div>
            </div>

            <span className="text-xs text-emerald-100/80 font-medium">
              English / हिन्दी / मराठी
            </span>
          </div>

          {/* Chat Messages Body with Village Illustration Wallpaper Atmosphere */}
          <div
            ref={chatScrollRef}
            className="flex-1 p-4 md:p-6 overflow-y-auto space-y-6 relative"
            style={{
              backgroundColor: '#eaf1f7',
              backgroundImage: `linear-gradient(rgba(235, 243, 250, 0.92), rgba(235, 243, 250, 0.92)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&auto=format&fit=crop&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {messages.map((msg) => {
              const isCitizen = msg.sender === 'citizen';

              return (
                <div key={msg.id} className="space-y-1.5 animate-in fade-in duration-200">
                  {isCitizen ? (
                    /* CITIZEN SPEECH BUBBLE (Image 3: Warm Orange / Amber background with audio waveform) */
                    <div className="flex items-start justify-end gap-3 max-w-2xl ml-auto">
                      <div className="flex-1 flex flex-col items-end">
                        <div className="bg-[#ea580c] hover:bg-[#d94e08] text-white p-4 rounded-3xl rounded-tr-xs shadow-md space-y-2.5 transition-all text-left">
                          {/* Audio Waveform Player Bar Preview */}
                          {msg.isAudioWaveform && (
                            <div className="bg-orange-700/60 rounded-xl p-2.5 flex items-center gap-3 border border-orange-400/40">
                              <div className="w-7 h-7 rounded-full bg-white text-[#ea580c] flex items-center justify-center font-bold shrink-0 shadow-xs">
                                <Play size={13} className="ml-0.5" />
                              </div>
                              <span className="text-[11px] font-mono font-semibold">0:00</span>
                              {/* Audio Wave Bars */}
                              <div className="flex-1 flex items-center gap-0.5 h-4 overflow-hidden">
                                {[40, 70, 90, 35, 65, 85, 45, 95, 60, 30, 80, 50, 70, 90, 30, 60, 85, 40, 75, 95, 60, 45, 80, 35, 65, 90, 50, 70, 30].map(
                                  (h, i) => (
                                    <div
                                      key={i}
                                      className="w-1 bg-white/80 rounded-full"
                                      style={{ height: `${h}%` }}
                                    />
                                  )
                                )}
                              </div>
                              <span className="text-[11px] font-mono font-semibold">{msg.duration || '0:18'}</span>
                            </div>
                          )}

                          {/* Citizen Message Text */}
                          <p className="text-xs sm:text-[13px] leading-relaxed text-white font-medium">
                            {msg.text}
                          </p>
                        </div>

                        {/* Timestamp & Copy Icon below bubble */}
                        <div className="flex items-center gap-2 mt-1 px-1 text-[11px] text-slate-600 font-medium">
                          <button
                            onClick={() => handleCopyText(msg.id, msg.text)}
                            className="hover:text-slate-900 cursor-pointer p-0.5 rounded transition-colors"
                            title="Copy message"
                          >
                            {copiedId === msg.id ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                          </button>
                          <span>{msg.timestamp}</span>
                        </div>
                      </div>

                      {/* Citizen Avatar on Right (Image 3) */}
                      <div className="w-10 h-10 rounded-full bg-amber-400 border-2 border-white shadow-md flex items-center justify-center font-bold text-slate-900 shrink-0 text-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100"
                          alt="Citizen"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  ) : (
                    /* AI BOT SPEECH BUBBLE (Image 3: Clean White Card with Detected Language Badge & Draft Docket) */
                    <div className="flex items-start justify-start gap-3 max-w-2xl">
                      {/* Bot Avatar on Left (Image 3) */}
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-[#15803d] shadow-md flex items-center justify-center font-bold text-[#15803d] shrink-0 text-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100"
                          alt="AI Bot"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 flex flex-col items-start">
                        <div className="bg-white text-slate-900 p-4 rounded-3xl rounded-tl-xs shadow-md border border-slate-200/90 space-y-3 w-full">
                          {/* Detected Language Header (Exact from Image 3: '✅ Detected language is English.') */}
                          {msg.detectedLang && (
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 pb-1.5 border-b border-slate-100">
                              <CheckCircle2 size={15} className="text-emerald-600" />
                              <span>Detected language is {msg.detectedLang}.</span>
                            </div>
                          )}

                          {/* Optional Audio Waveform for Bot */}
                          {msg.isAudioWaveform && (
                            <div className="bg-slate-50 rounded-xl p-2 flex items-center gap-3 border border-slate-200">
                              <div className="w-7 h-7 rounded-full bg-[#15803d] text-white flex items-center justify-center font-bold shrink-0 shadow-xs">
                                <Play size={13} className="ml-0.5" />
                              </div>
                              <span className="text-[11px] font-mono font-semibold text-slate-600">0:00</span>
                              <div className="flex-1 flex items-center gap-0.5 h-4 overflow-hidden">
                                {[30, 60, 80, 45, 90, 70, 35, 65, 85, 40, 75, 95, 50, 70, 30, 80, 60, 40, 90, 70, 50].map(
                                  (h, i) => (
                                    <div
                                      key={i}
                                      className="w-1 bg-[#15803d]/60 rounded-full"
                                      style={{ height: `${h}%` }}
                                    />
                                  )
                                )}
                              </div>
                              <span className="text-[11px] font-mono font-semibold text-slate-600">{msg.duration || '0:14'}</span>
                            </div>
                          )}

                          {/* Message Text */}
                          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-800">
                            {msg.text}
                          </p>

                          {/* Structured Grievance Draft Card with 'Verify Details' button */}
                          {msg.docketDraft && (
                            <div className="p-3.5 bg-[#f8faf8] rounded-2xl border border-emerald-200/80 space-y-2.5">
                              <div className="flex items-center justify-between pb-1 border-b border-emerald-100">
                                <span className="text-[11px] font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1">
                                  <Sparkles size={13} className="text-[#15803d]" />
                                  Structured AI Grievance Draft
                                </span>
                                <span className="text-[10px] font-bold font-mono bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full">
                                  Score: {msg.docketDraft.totalScore}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                <div>
                                  <span className="text-[10px] text-slate-500 font-medium block">Proposed Ministry</span>
                                  <span className="font-bold text-slate-900 leading-snug">{msg.docketDraft.ministry}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] text-slate-500 font-medium block">Department / Cell</span>
                                  <span className="font-semibold text-slate-800 leading-snug">{msg.docketDraft.department}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] text-slate-500 font-medium block">Location</span>
                                  <span className="font-medium text-slate-800">{msg.docketDraft.district}, {msg.docketDraft.state}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] text-slate-500 font-medium block">Urgency Priority</span>
                                  <span className="font-bold text-rose-700">{msg.docketDraft.priority}</span>
                                </div>
                              </div>

                              <div className="pt-1">
                                {msg.docketDraft.isVerified ? (
                                  <div className="p-2.5 bg-emerald-100/80 text-emerald-900 rounded-xl text-xs font-bold flex items-center justify-between">
                                    <span className="flex items-center gap-1.5">
                                      <CheckCircle2 size={15} className="text-emerald-700" />
                                      Verified & Registered ({msg.docketDraft.regNumber})
                                    </span>
                                    <span className="text-[11px] font-mono">SLA: 7 Days</span>
                                  </div>
                                ) : (
                                  /* VERIFY DETAILS BUTTON (Image 3 requirement: "Please hit the Verify Details button to officially register it") */
                                  <button
                                    onClick={() => handleVerifyAndSubmit(msg.docketDraft!, msg.id)}
                                    className="w-full py-2.5 px-4 bg-[#f5b73d] hover:bg-[#eab308] active:scale-95 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                                  >
                                    <CheckCircle2 size={16} />
                                    <span>Verify Details & Register Docket</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Timestamp & Copy Icon below bot bubble */}
                        <div className="flex items-center gap-2 mt-1 px-1 text-[11px] text-slate-600 font-medium">
                          <button
                            onClick={() => handleCopyText(msg.id, msg.text)}
                            className="hover:text-slate-900 cursor-pointer p-0.5 rounded transition-colors"
                            title="Copy message"
                          >
                            {copiedId === msg.id ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                          </button>
                          <span>{msg.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {isSubmitting && (
              <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl border border-slate-200 w-fit text-xs text-slate-700 shadow-md animate-in fade-in">
                <RefreshCw size={14} className="animate-spin text-[#15803d]" />
                <span className="font-semibold">AI is analyzing NLP intent and routing parameters...</span>
              </div>
            )}
          </div>

          {/* Bottom Disclaimer Banner (Exact wording from Image 3) */}
          <div className="bg-white/95 backdrop-blur-xs border-t border-slate-200/90 px-4 py-2 text-center text-xs text-slate-600 flex flex-col items-center justify-center gap-0.5 z-10">
            <div className="flex items-center gap-1.5 font-medium text-slate-700 text-[11px]">
              <Info size={14} className="text-slate-500 shrink-0" />
              <span>The bot responses are generated by AI please verify the details before submit.</span>
            </div>
            <span className="text-[11px] text-slate-500 font-semibold">
              Please hit the <strong className="text-slate-900">Verify Details</strong> button to officially register it.
            </span>
          </div>

          {/* Quick Input Bar at Bottom */}
          <div className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2.5 z-10">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your grievance in English, हिन्दी, or मराठी..."
              className="flex-1 px-4 py-2.5 bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-xs text-slate-900 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#15803d]/20 focus:border-[#15803d] transition-all font-sans"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={isSubmitting || !inputVal.trim()}
              className="p-2.5 bg-[#15803d] hover:bg-[#166534] disabled:opacity-40 text-white rounded-2xl transition-all cursor-pointer shadow-xs"
              title="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Quick Scenario Dispatch & Synced Cases (4-5 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Quick Preset Grievance Dispatch (Matching Image 1 & 2 Card Style) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Building2 size={18} className="text-[#15803d]" />
                <h3 className="text-sm font-bold text-slate-900">Quick Ingestion Scenarios</h3>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                20k Calibrated
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Click any scenario to simulate citizen voice/chat intake and observe automated NLP tri-factor calculation:
            </p>

            <div className="space-y-2.5">
              {/* Scenario 1: Khadan Pond Dumping (Image 3) */}
              <button
                onClick={() =>
                  handleSendMessage(
                    'Currently, nearby my area there is a pond which is locally called the Khadan. and there too much waste is being put in the system. into that pond and it is very dirty. I want to make a complaint so that There is some maintenance done to clean up that pond.'
                  )
                }
                className="w-full p-3 text-left rounded-xl border border-slate-200 hover:border-[#15803d] bg-slate-50/60 hover:bg-[#f0fdf4] transition-all cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-[#15803d]">
                    🌊 Khadan Pond Garbage Dumping
                  </span>
                  <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.2 rounded-full">
                    Swachh Bharat
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 line-clamp-2">
                  Waste dumping in Khadan pond causing contamination and hygiene hazards in Pune.
                </p>
              </button>

              {/* Scenario 2: NH-48 Compensation */}
              <button
                onClick={() =>
                  handleSendMessage(
                    'NH-48 expressway expansion land compensation pending for 14 months despite high court order in Pune district.'
                  )
                }
                className="w-full p-3 text-left rounded-xl border border-slate-200 hover:border-[#15803d] bg-slate-50/60 hover:bg-[#f0fdf4] transition-all cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-[#15803d]">
                    🚧 NH-48 Land Compensation Delay
                  </span>
                  <span className="text-[10px] font-bold bg-rose-100 text-rose-800 px-2 py-0.2 rounded-full">
                    Critical
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 line-clamp-2">
                  Highway acquisition compensation withheld by revenue authority.
                </p>
              </button>

              {/* Scenario 3: Power Transformer Burnout */}
              <button
                onClick={() =>
                  handleSendMessage(
                    'गांव का 100kVA मुख्य बिजली ट्रांसफार्मर 4 दिन से जला हुआ है। लगातार बिजली गुल रहने से कृषि पंप बंद पड़े हैं।'
                  )
                }
                className="w-full p-3 text-left rounded-xl border border-slate-200 hover:border-[#15803d] bg-slate-50/60 hover:bg-[#f0fdf4] transition-all cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-[#15803d]">
                    ⚡ Village Transformer Outage (हिन्दी)
                  </span>
                  <span className="text-[10px] font-bold bg-rose-100 text-rose-800 px-2 py-0.2 rounded-full">
                    Power
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 line-clamp-2">
                  100kVA transformer burnt out causing continuous blackout for agricultural pumps.
                </p>
              </button>
            </div>
          </div>

          {/* Dockets Synchronized to Live CRM */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Live Registered Dockets
              </h4>
              <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-mono font-bold">
                {recentDockets.length} Active
              </span>
            </div>

            {recentDockets.length > 0 ? (
              <div className="space-y-2.5">
                {recentDockets.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => onSelectGrievance(doc)}
                    className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200/80 transition-all cursor-pointer space-y-1 group"
                  >
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono font-bold text-slate-900 group-hover:text-[#15803d]">
                        {doc.registrationNumber}
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.2 rounded-full font-bold">
                        {doc.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 line-clamp-1 font-medium">{doc.subject}</p>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                      <span>{doc.district}, {doc.state}</span>
                      <span className="text-[#15803d] font-bold flex items-center gap-0.5 group-hover:underline">
                        View in CRM <ArrowRight size={11} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-xs text-slate-400 bg-slate-50 rounded-xl">
                Submit and verify a grievance to see it sync in real time.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
