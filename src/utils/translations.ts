export type AppLanguage = 'en' | 'hi' | 'mr';

export interface Translations {
  // Brand & Header
  appTitle: string;
  appSubtitle: string;
  welcomeExecutive: string;
  portalSubtitle: string;
  locationName: string;
  searchPlaceholder: string;
  incidentAlerts: string;
  pendingCases: string;
  noRecordsFound: string;
  markRead: string;
  newAlerts: string;
  nationalEscalationDesk: string;
  recordsCount: string;

  // Sidebar Tabs
  tabDashboard: string;
  tabDashboardSub: string;
  tabMaps: string;
  tabMapsSub: string;
  tabGrievances: string;
  tabGrievancesSub: string;
  tabPredictive: string;
  tabPredictiveSub: string;
  tabWhatsAppBot: string;
  tabWhatsAppBotSub: string;
  futureIntegrationBadge: string;
  nationalNode: string;

  // Dashboard Page
  nationalOverview: string;
  deepDiveGis: string;
  slaResolutionRate: string;
  targetMet: string;
  statutoryCompliance: string;
  citizenRedressals: string;
  highVolume: string;
  quarterGrowth: string;
  viewRegistry: string;
  todaysActionPlan: string;
  activeTasks: string;
  takeAction: string;
  impact: string;
  todayLabel: string;
  pendingBacklog: string;
  slaCompliance: string;
  regionalHotspots: string;
  resetAllIndia: string;
  districtBreakdown: string;
  jurisdictionsCount: string;
  close: string;

  // Table Headers
  thDistrict: string;
  thState: string;
  thPending: string;
  thResolved: string;
  thSlaCompliance: string;
  thPrimaryIssue: string;
  thDocketId: string;
  thCitizen: string;
  thCategory: string;
  thJurisdiction: string;
  thDepartment: string;
  thPriority: string;
  thStatus: string;
  thSlaStatus: string;
  thAssignedOfficer: string;
  thDate: string;
  thRiskLevel: string;
  thActions: string;

  // Filters
  filterState: string;
  filterDistrict: string;
  filterDepartment: string;
  filterPriority: string;
  filterStatus: string;
  filterRiskLevel: string;
  filterAllStates: string;
  filterAllDistricts: string;
  filterAllDepartments: string;
  filterAllPriorities: string;
  filterAllStatuses: string;
  filterAllRisks: string;
  filterSelectStateFirst: string;
  activeFilters: string;
  resetFilters: string;

  // Time Horizon Filter
  timeHorizon: string;
  horizon7d: string;
  horizon30d: string;
  horizon90d: string;
  horizonThisYear: string;
  horizonAllTime: string;

  // Status Tab Counts & Badges
  statusAll: string;
  statusUnderReview: string;
  statusInvestigation: string;
  statusActionTaken: string;
  statusResolved: string;
  statusAppealed: string;
  statusClosed: string;
  statusRegistered: string;
  criticalRisk: string;

  // Priorities & SLA & Risk
  priorityCritical: string;
  priorityHigh: string;
  priorityMedium: string;
  priorityLow: string;
  slaOnTrack: string;
  slaAtRisk: string;
  slaCritical: string;
  slaBreached: string;
  riskCritical: string;
  riskHigh: string;
  riskMedium: string;
  riskLow: string;

  // Pagination & Directory Controls
  showingResults: string;
  ofTotal: string;
  previous: string;
  next: string;
  perPage: string;
  selectedItems: string;
  markResolvedBulk: string;
  escalateBulk: string;
  columnOptions: string;
  clearSelection: string;
  viewDetails: string;

  // Geospatial Map Page
  geospatialTitle: string;
  geospatialSubtitle: string;
  monitoredDistricts: string;
  acrossStates: string;
  highestBacklogState: string;
  topSlaPerformer: string;
  aiHotspotClusters: string;
  focusState: string;
  nationalView: string;
  districtDetails: string;
  nodalOfficer: string;
  avgResolutionTime: string;
  citizenSentiment: string;

  // Predictive & Time Horizon Page
  predictiveTitle: string;
  predictiveSubtitle: string;
  forecastVolumeChart: string;
  predictedCases: string;
  lowerConfidence: string;
  upperConfidence: string;
  scenarioSimulation: string;
  simulationDesc: string;
  staffingAdjustment: string;
  inflowSurgeRate: string;
  automationAdoption: string;
  projectedBreachRate: string;
  projectedLatency: string;
  workforceHealth: string;
  seasonalPatternTitle: string;
  seasonalPatternDesc: string;

  // WhatsApp AI Bot Page (Marked as Future Integration / Demo)
  whatsappBotTitle: string;
  whatsappBotSubtitle: string;
  futureIntegrationNotice: string;
  demoPrototypeBadge: string;
  demoPrototypeDesc: string;
  verifiedCitizenChat: string;
  officialBotOnline: string;
  encryptionNotice: string;
  voiceNoteSimulation: string;
  typeMessage: string;
  send: string;
  voiceTranscribed: string;
  botAnalyzing: string;
  aiExtractionTitle: string;
  aiExtractionDesc: string;
  generatedDocketId: string;
  assignedDepartment: string;
  categoryIssue: string;
  urgencyLevel: string;
  inspectInCrm: string;
  syncedDocketsTitle: string;
  docketsLodgedCount: string;
  noBotCasesYet: string;
  viewCrm: string;
  quickOptPmkisan: string;
  quickOptRoad: string;
  quickOptPower: string;
  quickOptTrack: string;

  // Detail Drawer
  drawerCitizenInfo: string;
  drawerPhone: string;
  drawerEmail: string;
  drawerAddress: string;
  drawerCaseDetails: string;
  drawerDescription: string;
  drawerAssignedOfficer: string;
  drawerTimeline: string;
  drawerAiAssessment: string;
  drawerRecommendedAction: string;
  drawerOfficialDirectives: string;
  drawerLogDirective: string;
  drawerDirectivePlaceholder: string;
  drawerSubmitDirective: string;
  drawerActionResolve: string;
  drawerActionEscalate: string;
  drawerActionReopen: string;
  drawerTabOverview: string;
  drawerTabTimeline: string;
  drawerTabAi: string;
  drawerTabActions: string;

  // Extra labels
  overviewTab: string;
  timelineTab: string;
  aiNlpTab: string;
  actionsTab: string;
  grievanceStatement: string;
  complainantDetails: string;
  administrativeJurisdiction: string;
  designatedNodalOfficer: string;
  slaWindow: string;
  aiRecommendation: string;
  registeredDate: string;
  lastUpdated: string;
  markResolved: string;
  escalate: string;
  reopen: string;
  directExecutiveAction: string;
  logOfficialNote: string;
  logNotePlaceholder: string;
  saveDirective: string;
  customComplaintTitle: string;
  customComplaintSubtitle: string;
  selectMinistry: string;
  complainantName: string;
  mobileNumber: string;
  stateSelect: string;
  districtInput: string;
  complaintText: string;
  submitToWhatsApp: string;
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    // Brand & Header
    appTitle: 'GrievanceIQ',
    appSubtitle: 'Executive Grievance Co-pilot',
    welcomeExecutive: 'Welcome back, Krish Joshi!',
    portalSubtitle: 'DARPG Centralised Public Grievance Redress and Monitoring System',
    locationName: 'Central Secretariat, New Delhi',
    searchPlaceholder: 'Search registration ID, citizen name, district, keyword...',
    incidentAlerts: 'SLA Incident Alerts',
    pendingCases: 'Pending',
    noRecordsFound: 'No grievance records found.',
    markRead: 'Mark read',
    newAlerts: 'New',
    nationalEscalationDesk: 'National Escalation Desk • Nodal Response Synchronized',
    recordsCount: 'Records:',

    // Sidebar Tabs
    tabDashboard: 'Dashboard',
    tabDashboardSub: 'Overview & Key Metrics',
    tabMaps: 'Geospatial Map',
    tabMapsSub: 'Districts & SLA Zones',
    tabGrievances: 'Grievance Directory',
    tabGrievancesSub: 'Citizen Cases & Redressal',
    tabPredictive: 'AI & Forecasts',
    tabPredictiveSub: 'Surge Forecasts & Trends',
    tabWhatsAppBot: 'WhatsApp AI Bot',
    tabWhatsAppBotSub: 'Citizen Intake & Lodging',
    futureIntegrationBadge: 'Prototype',
    nationalNode: 'DARPG National Node Active',

    // Dashboard Page
    nationalOverview: 'National Overview',
    deepDiveGis: 'Detailed Geospatial Map',
    slaResolutionRate: 'SLA Resolution Rate',
    targetMet: 'Target Met',
    statutoryCompliance: 'Target >85% compliance achieved across 15 hubs',
    citizenRedressals: 'Citizen Redressals Completed',
    highVolume: 'High Volume',
    quarterGrowth: '+12.4% vs last quarter',
    viewRegistry: 'View Grievance Directory →',
    todaysActionPlan: "Today's Action Plan",
    activeTasks: 'Tasks',
    takeAction: 'Take Action',
    impact: 'Impact',
    todayLabel: 'Today',
    pendingBacklog: 'Pending Backlog',
    slaCompliance: 'SLA Compliance',
    regionalHotspots: 'Regional Hotspots',
    resetAllIndia: 'Reset to All India',
    districtBreakdown: 'District Breakdown',
    jurisdictionsCount: 'jurisdictions',
    close: 'Close',

    // Table Headers
    thDistrict: 'District',
    thState: 'State',
    thPending: 'Pending',
    thResolved: 'Resolved',
    thSlaCompliance: 'SLA Compliance',
    thPrimaryIssue: 'Primary Issue',
    thDocketId: 'Docket ID',
    thCitizen: 'Citizen Name',
    thCategory: 'Category',
    thJurisdiction: 'Jurisdiction',
    thDepartment: 'Department',
    thPriority: 'Priority',
    thStatus: 'Status',
    thSlaStatus: 'SLA State',
    thAssignedOfficer: 'Assigned Officer',
    thDate: 'Created Date',
    thRiskLevel: 'Risk Level',
    thActions: 'Actions',

    // Filters
    filterState: 'State / UT',
    filterDistrict: 'District',
    filterDepartment: 'Department',
    filterPriority: 'Priority',
    filterStatus: 'Status',
    filterRiskLevel: 'Risk Level',
    filterAllStates: 'All States (15)',
    filterAllDistricts: 'All Districts',
    filterAllDepartments: 'All Departments (10)',
    filterAllPriorities: 'All Priorities',
    filterAllStatuses: 'All Statuses',
    filterAllRisks: 'All Risk Levels',
    filterSelectStateFirst: 'Select State First',
    activeFilters: 'Active Filters:',
    resetFilters: 'Reset Filters',

    // Time Horizon Filter (for Grievance Directory)
    timeHorizon: 'Time Horizon:',
    horizon7d: 'Last 7 Days',
    horizon30d: 'Last 30 Days',
    horizon90d: 'Last 90 Days',
    horizonThisYear: 'This Year (2026)',
    horizonAllTime: 'All Records',

    // Status Tab Counts & Badges
    statusAll: 'All Cases',
    statusUnderReview: 'Under Review',
    statusInvestigation: 'Investigation',
    statusActionTaken: 'Action Taken',
    statusResolved: 'Resolved',
    statusAppealed: 'Appealed',
    statusClosed: 'Closed',
    statusRegistered: 'Registered',
    criticalRisk: 'Critical Risk',

    // Priorities & SLA & Risk
    priorityCritical: 'Critical',
    priorityHigh: 'High',
    priorityMedium: 'Medium',
    priorityLow: 'Low',
    slaOnTrack: 'On Track',
    slaAtRisk: 'At Risk',
    slaCritical: 'Critical',
    slaBreached: 'Breached',
    riskCritical: 'Critical Risk',
    riskHigh: 'High Risk',
    riskMedium: 'Medium Risk',
    riskLow: 'Low Risk',

    // Pagination & Directory Controls
    showingResults: 'Showing',
    ofTotal: 'of',
    previous: 'Previous',
    next: 'Next',
    perPage: 'per page',
    selectedItems: 'selected',
    markResolvedBulk: 'Mark as Resolved',
    escalateBulk: 'Escalate to Committee',
    columnOptions: 'Columns',
    clearSelection: 'Clear Selection',
    viewDetails: 'View Details',

    // Geospatial Map Page
    geospatialTitle: 'Geospatial Intelligence & Jurisdictional Hotspots',
    geospatialSubtitle: 'Interactive map analytics for tracking pending caseloads, SLA adherence, and regional hotspots.',
    monitoredDistricts: 'Monitored Districts',
    acrossStates: 'Across 36 States/UTs',
    highestBacklogState: 'Highest Backlog State',
    topSlaPerformer: 'Top SLA Performer',
    aiHotspotClusters: 'AI Hotspot Clusters',
    focusState: 'Focus State:',
    nationalView: 'All India (National View)',
    districtDetails: 'District Details',
    nodalOfficer: 'Nodal Officer',
    avgResolutionTime: 'Avg Resolution Time',
    citizenSentiment: 'Citizen Sentiment',

    // Predictive & Time Horizon Page
    predictiveTitle: 'Predictive Workload & Time Horizon Analytics',
    predictiveSubtitle: 'Multi-period forecast of seasonal volume spikes, SLA breach risks, and staff resource requirements.',
    forecastVolumeChart: 'Forecasted Grievance Inflow (Next Months)',
    predictedCases: 'Predicted Cases',
    lowerConfidence: 'Lower Bound',
    upperConfidence: 'Upper Bound',
    scenarioSimulation: 'What-If Policy Simulation',
    simulationDesc: 'Adjust parameters below to simulate changes in staffing, inflow, and automated triage.',
    staffingAdjustment: 'Staff Capacity Change (%):',
    inflowSurgeRate: 'Complaint Inflow Surge (%):',
    automationAdoption: 'AI Automated Triage (%):',
    projectedBreachRate: 'Projected SLA Breach Rate:',
    projectedLatency: 'Projected Avg Resolution Time:',
    workforceHealth: 'Workforce Stress Level:',
    seasonalPatternTitle: 'Seasonal Inflow Patterns',
    seasonalPatternDesc: 'Historical trends indicate sharp spikes during monsoon agrarian cycles and fiscal year transitions.',

    // WhatsApp AI Bot Page (Marked as Future Integration / Demo)
    whatsappBotTitle: 'WhatsApp AI Grievance Assistant',
    whatsappBotSubtitle: 'Citizen multi-lingual grievance intake, voice note transcription, and automatic registration simulation.',
    futureIntegrationNotice: 'Future Integration — Demonstration Prototype Only',
    demoPrototypeBadge: 'Demo Prototype Only',
    demoPrototypeDesc: 'This conversational interface is a working demonstration prototype showing future WhatsApp Citizen API integration with GrievanceIQ.',
    verifiedCitizenChat: 'Official Grievance Assistant • Verified Citizen Service',
    officialBotOnline: 'Official DARPG Assistant • Online',
    encryptionNotice: 'Messages are simulated and automatically registered in GrievanceIQ.',
    voiceNoteSimulation: 'Simulate Voice Note',
    typeMessage: 'Type message or grievance in English, Hindi, or Marathi...',
    send: 'Send',
    voiceTranscribed: 'Voice Note Transcribed (Speech-to-Text)',
    botAnalyzing: 'GrievanceIQ AI is analyzing grievance...',
    aiExtractionTitle: 'AI Entity Extraction & Docket Generator',
    aiExtractionDesc: 'Extracted key grievance parameters ready for automatic CRM ingestion.',
    generatedDocketId: 'Generated Docket ID:',
    assignedDepartment: 'Assigned Department:',
    categoryIssue: 'Category Issue:',
    urgencyLevel: 'Urgency Risk:',
    inspectInCrm: 'Inspect in Grievance Directory →',
    syncedDocketsTitle: 'Live Synced Dockets (This Session)',
    docketsLodgedCount: 'Lodged',
    noBotCasesYet: 'No new WhatsApp cases registered yet. Type a message or click a preset to try.',
    viewCrm: 'View in Directory',
    quickOptPmkisan: '🌾 PM-KISAN 16th Installment Missing',
    quickOptRoad: '🛣️ Rural Road Repair Required',
    quickOptPower: '⚡ Power Cut & Transformer Failure',
    quickOptTrack: '🔍 Track Docket Status',

    // Detail Drawer
    drawerCitizenInfo: 'Citizen Information',
    drawerPhone: 'Phone Number',
    drawerEmail: 'Email Address',
    drawerAddress: 'Location / Address',
    drawerCaseDetails: 'Grievance Particulars',
    drawerDescription: 'Full Complaint Description',
    drawerAssignedOfficer: 'Assigned Nodal Officer',
    drawerTimeline: 'Action & Audit History',
    drawerAiAssessment: 'AI Predictive Assessment',
    drawerRecommendedAction: 'Recommended Next Step',
    drawerOfficialDirectives: 'Official Directives & Orders',
    drawerLogDirective: 'Issue Official Directive',
    drawerDirectivePlaceholder: 'Enter executive instructions for the nodal officer...',
    drawerSubmitDirective: 'Log Directive',
    drawerActionResolve: 'Mark as Resolved',
    drawerActionEscalate: 'Escalate to Secretary',
    drawerActionReopen: 'Reopen Investigation',
    drawerTabOverview: 'Overview',
    drawerTabTimeline: 'Timeline',
    drawerTabAi: 'AI Insights',
    drawerTabActions: 'Directives',

    // Extra labels
    overviewTab: 'Case Overview',
    timelineTab: 'Action Timeline',
    aiNlpTab: 'AI NLP Insights',
    actionsTab: 'Direct Actions',
    grievanceStatement: 'Grievance Statement',
    complainantDetails: 'Complainant Profile',
    administrativeJurisdiction: 'Administrative Jurisdiction',
    designatedNodalOfficer: 'Designated Nodal Officer',
    slaWindow: 'SLA Window',
    aiRecommendation: 'AI Recommended Action',
    registeredDate: 'Registered',
    lastUpdated: 'Last Updated',
    markResolved: 'Mark as Resolved',
    escalate: 'Escalate to Secretary',
    reopen: 'Reopen Investigation',
    directExecutiveAction: 'Executive Action',
    logOfficialNote: 'Issue Executive Directive Note',
    logNotePlaceholder: 'Type binding order or directions for the nodal officer...',
    saveDirective: 'Record Directive',
    customComplaintTitle: 'Submit Custom Grievance',
    customComplaintSubtitle: 'Specify the exact Ministry and details of the complaint to lodge directly.',
    selectMinistry: 'Select Ministry / Department',
    complainantName: 'Citizen Name',
    mobileNumber: 'Mobile Number',
    stateSelect: 'Select State',
    districtInput: 'District',
    complaintText: 'Complaint Subject & Details',
    submitToWhatsApp: 'Lodge via WhatsApp Bot',
  },

  hi: {
    // Brand & Header
    appTitle: 'ग्रीवांसआईक्यू',
    appSubtitle: 'शिकायत निवारण सहायक',
    welcomeExecutive: 'स्वागत है, कृष जोशी!',
    portalSubtitle: 'डीएआरपीजी केंद्रीकृत लोक शिकायत निवारण और निगरानी प्रणाली',
    locationName: 'केंद्रीय सचिवालय, नई दिल्ली',
    searchPlaceholder: 'पंजीकरण संख्या, नागरिक का नाम, जिला या विषय खोजें...',
    incidentAlerts: 'एसएलए उल्लंघन सूचनाएं',
    pendingCases: 'लंबित',
    noRecordsFound: 'कोई शिकायत रिकॉर्ड नहीं मिला।',
    markRead: 'पढ़ा हुआ चिह्नित करें',
    newAlerts: 'नई सूचनाएं',
    nationalEscalationDesk: 'राष्ट्रीय स्तर डेस्क • नोडल समन्वय सक्रिय',
    recordsCount: 'कुल रिकॉर्ड:',

    // Sidebar Tabs
    tabDashboard: 'डैशबोर्ड',
    tabDashboardSub: 'अवलोकन एवं मुख्य आंकड़े',
    tabMaps: 'भू-स्थानिक मानचित्र',
    tabMapsSub: 'जिला एवं एसएलए क्षेत्र',
    tabGrievances: 'शिकायत निर्देशिका',
    tabGrievancesSub: 'नागरिक मामले एवं निवारण',
    tabPredictive: 'एआई एवं पूर्वानुमान',
    tabPredictiveSub: 'रुझान और कार्यभार अनुमान',
    tabWhatsAppBot: 'व्हाट्सएप एआई बॉट',
    tabWhatsAppBotSub: 'नागरिक शिकायत दर्ज करें',
    futureIntegrationBadge: 'प्रोटोटाइप',
    nationalNode: 'डीएआरपीजी राष्ट्रीय केंद्र सक्रिय',

    // Dashboard Page
    nationalOverview: 'राष्ट्रीय अवलोकन',
    deepDiveGis: 'विस्तृत भू-मानचित्र देखें',
    slaResolutionRate: 'समयबद्ध समाधान दर',
    targetMet: 'लक्ष्य पूर्ण',
    statutoryCompliance: '15 केंद्रों में >85% वैधानिक अनुपालन लक्ष्य हासिल किया गया',
    citizenRedressals: 'कुल नागरिक शिकायत निवारण पूर्ण',
    highVolume: 'उच्च कार्यभार',
    quarterGrowth: '+12.4% पिछली तिमाही की तुलना में',
    viewRegistry: 'शिकायत निर्देशिका देखें →',
    todaysActionPlan: 'आज की कार्य योजना',
    activeTasks: 'कार्य',
    takeAction: 'कार्रवाई करें',
    impact: 'प्रभाव',
    todayLabel: 'आज',
    pendingBacklog: 'लंबित शिकायतें',
    slaCompliance: 'समय सीमा अनुपालन',
    regionalHotspots: 'उच्च भार वाले क्षेत्र',
    resetAllIndia: 'अखिल भारतीय दृश्य पर लौटें',
    districtBreakdown: 'जिलावार विवरण',
    jurisdictionsCount: 'जिले',
    close: 'बंद करें',

    // Table Headers
    thDistrict: 'जिला',
    thState: 'राज्य',
    thPending: 'लंबित',
    thResolved: 'निराकृत',
    thSlaCompliance: 'समय अनुपालन',
    thPrimaryIssue: 'प्रमुख समस्या',
    thDocketId: 'पंजीकरण संख्या',
    thCitizen: 'नागरिक का नाम',
    thCategory: 'श्रेणी',
    thJurisdiction: 'कार्यक्षेत्र',
    thDepartment: 'विभाग',
    thPriority: 'प्राथमिकता',
    thStatus: 'स्थिति',
    thSlaStatus: 'समय सीमा',
    thAssignedOfficer: 'नियुक्त अधिकारी',
    thDate: 'दर्ज करने की तिथि',
    thRiskLevel: 'जोखिम स्तर',
    thActions: 'कार्रवाई',

    // Filters
    filterState: 'राज्य / केंद्र शासित प्रदेश',
    filterDistrict: 'जिला',
    filterDepartment: 'विभाग',
    filterPriority: 'प्राथमिकता',
    filterStatus: 'स्थिति',
    filterRiskLevel: 'जोखिम स्तर',
    filterAllStates: 'सभी राज्य (15)',
    filterAllDistricts: 'सभी जिले',
    filterAllDepartments: 'सभी विभाग (10)',
    filterAllPriorities: 'सभी प्राथमिकताएं',
    filterAllStatuses: 'सभी स्थितियां',
    filterAllRisks: 'सभी जोखिम स्तर',
    filterSelectStateFirst: 'पहले राज्य चुनें',
    activeFilters: 'लागू फ़िल्टर:',
    resetFilters: 'फ़िल्टर हटाएं',

    // Time Horizon Filter (for Grievance Directory)
    timeHorizon: 'समय सीमा:',
    horizon7d: 'पिछले 7 दिन',
    horizon30d: 'पिछले 30 दिन',
    horizon90d: 'पिछले 90 दिन',
    horizonThisYear: 'इस वर्ष (2026)',
    horizonAllTime: 'सभी रिकॉर्ड',

    // Status Tab Counts & Badges
    statusAll: 'सभी मामले',
    statusUnderReview: 'समीक्षाधीन',
    statusInvestigation: 'जांच जारी',
    statusActionTaken: 'कार्रवाई की गई',
    statusResolved: 'निराकृत',
    statusAppealed: 'पुनर्विचारित',
    statusClosed: 'बंद',
    statusRegistered: 'पंजीकृत',
    criticalRisk: 'गंभीर जोखिम',

    // Priorities & SLA & Risk
    priorityCritical: 'अति-गंभीर',
    priorityHigh: 'उच्च',
    priorityMedium: 'मध्यम',
    priorityLow: 'सामान्य',
    slaOnTrack: 'समय पर',
    slaAtRisk: 'जोखिम में',
    slaCritical: 'अति-विलंब',
    slaBreached: 'समय सीमा समाप्त',
    riskCritical: 'अति-गंभीर जोखिम',
    riskHigh: 'उच्च जोखिम',
    riskMedium: 'मध्यम जोखिम',
    riskLow: 'सामान्य जोखिम',

    // Pagination & Directory Controls
    showingResults: 'प्रदर्शित',
    ofTotal: 'कुल में से',
    previous: 'पिछला',
    next: 'अगला',
    perPage: 'प्रति पृष्ठ',
    selectedItems: 'चयनित',
    markResolvedBulk: 'समाधान चिह्नित करें',
    escalateBulk: 'उच्च समिति को भेजें',
    columnOptions: 'कॉलम चुनें',
    clearSelection: 'चयन हटाएं',
    viewDetails: 'विवरण देखें',

    // Geospatial Map Page
    geospatialTitle: 'भू-स्थानिक विश्लेषण एवं क्षेत्रीय केंद्र',
    geospatialSubtitle: 'लंबित मामलों, समय सीमा अनुपालन और संवेदनशील क्षेत्रों की निगरानी हेतु इंटरैक्टिव मानचित्र।',
    monitoredDistricts: 'निगरानी अधीन जिले',
    acrossStates: '36 राज्यों/केंद्र शासित प्रदेशों में',
    highestBacklogState: 'सर्वाधिक लंबित मामलों वाला राज्य',
    topSlaPerformer: 'सर्वश्रेष्ठ समयबद्ध राज्य',
    aiHotspotClusters: 'सक्रिय संवेदनशील क्षेत्र',
    focusState: 'राज्य चुनें:',
    nationalView: 'अखिल भारतीय (राष्ट्रीय स्तर)',
    districtDetails: 'जिला विवरण',
    nodalOfficer: 'नोडल अधिकारी',
    avgResolutionTime: 'औसत समाधान समय',
    citizenSentiment: 'नागरिक संतुष्टि',

    // Predictive & Time Horizon Page
    predictiveTitle: 'कार्यभार पूर्वानुमान एवं समय सीमा विश्लेषण',
    predictiveSubtitle: 'आगामी महीनों में संभावित शिकायतों की संख्या, समय सीमा जोखिम और आवश्यक कर्मचारियों का पूर्वानुमान।',
    forecastVolumeChart: 'संभावित शिकायतों की संख्या (आगामी माह)',
    predictedCases: 'अनुमानित मामले',
    lowerConfidence: 'न्यूनतम अनुमान',
    upperConfidence: 'अधिकतम अनुमान',
    scenarioSimulation: 'सिमुलेशन और योजना निर्माण',
    simulationDesc: 'कर्मचारियों की संख्या और तकनीक का प्रभाव देखने के लिए नीचे दिए गए विकल्पों को बदलें।',
    staffingAdjustment: 'कर्मचारियों की संख्या में बदलाव (%):',
    inflowSurgeRate: 'शिकायतों में संभावित वृद्धि (%):',
    automationAdoption: 'एआई द्वारा त्वरित निपटान (%):',
    projectedBreachRate: 'अनुमानित समय सीमा उल्लंघन दर:',
    projectedLatency: 'अनुमानित औसत समाधान समय:',
    workforceHealth: 'कर्मचारियों पर कार्यभार स्तर:',
    seasonalPatternTitle: 'मौसमी रुझान',
    seasonalPatternDesc: 'कृषि और वित्तीय वर्ष के अंत में शिकायतों की संख्या में वृद्धि दर्ज की जाती है।',

    // WhatsApp AI Bot Page (Marked as Future Integration / Demo)
    whatsappBotTitle: 'व्हाट्सएप एआई शिकायत सहायक',
    whatsappBotSubtitle: 'नागरिकों के लिए बहुभाषी शिकायत पंजीकरण, वॉयस नोट सुविधा और स्वचालित पंजीकरण।',
    futureIntegrationNotice: 'भावी एकीकरण — केवल प्रदर्शन प्रोटोटाइप',
    demoPrototypeBadge: 'प्रदर्शन प्रोटोटाइप',
    demoPrototypeDesc: 'यह एक प्रायोगिक प्रदर्शन प्रोटोटाइप है, जो भविष्य में ग्रीवांसआईक्यू के साथ व्हाट्सएप एकीकरण को दर्शाता है।',
    verifiedCitizenChat: 'आधिकारिक शिकायत सहायक • सत्यापित सेवा',
    officialBotOnline: 'आधिकारिक डीएआरपीजी सहायक • ऑनलाइन',
    encryptionNotice: 'संदेश सुरक्षित हैं और ग्रीवांसआईक्यू पोर्टल में स्वचालित रूप से पंजीकृत होते हैं।',
    voiceNoteSimulation: 'वॉयस नोट भेजें',
    typeMessage: 'हिंदी, अंग्रेजी या मराठी में संदेश या शिकायत लिखें...',
    send: 'भेजें',
    voiceTranscribed: 'वॉयस नोट को टेक्स्ट में बदला गया',
    botAnalyzing: 'ग्रीवांसआईक्यू एआई शिकायत का विश्लेषण कर रहा है...',
    aiExtractionTitle: 'एआई द्वारा शिकायत का स्वतः वर्गीकरण',
    aiExtractionDesc: 'शिकायत से निकाली गई मुख्य जानकारी स्वचालित पंजीकरण हेतु तैयार है।',
    generatedDocketId: 'पंजीकरण संख्या:',
    assignedDepartment: 'संबंधित विभाग:',
    categoryIssue: 'समस्या का प्रकार:',
    urgencyLevel: 'प्राथमिकता स्तर:',
    inspectInCrm: 'शिकायत निर्देशिका में देखें →',
    syncedDocketsTitle: 'सत्र में दर्ज की गई शिकायतें',
    docketsLodgedCount: 'पंजीकृत',
    noBotCasesYet: 'इस सत्र में अभी कोई शिकायत दर्ज नहीं की गई है। परीक्षण के लिए संदेश लिखें या सुझाव चुनें।',
    viewCrm: 'निर्देशिका में देखें',
    quickOptPmkisan: '🌾 पीएम-किसान सम्मान निधि किस्त नहीं आई',
    quickOptRoad: '🛣️ ग्रामीण सड़क मरम्मत एवं गड्ढे',
    quickOptPower: '⚡ बिजली आपूर्ति व ट्रांसफार्मर खराबी',
    quickOptTrack: '🔍 शिकायत की स्थिति जांचें',

    // Detail Drawer
    drawerCitizenInfo: 'नागरिक का विवरण',
    drawerPhone: 'फोन नंबर',
    drawerEmail: 'ईमेल पता',
    drawerAddress: 'पता / स्थान',
    drawerCaseDetails: 'शिकायत की मुख्य जानकारी',
    drawerDescription: 'शिकायत का संपूर्ण विवरण',
    drawerAssignedOfficer: 'नियुक्त नोडल अधिकारी',
    drawerTimeline: 'कार्रवाई एवं इतिहास',
    drawerAiAssessment: 'एआई विश्लेषण',
    drawerRecommendedAction: 'अनुशंसित अगला कदम',
    drawerOfficialDirectives: 'आधिकारिक आदेश एवं निर्देश',
    drawerLogDirective: 'नया निर्देश जारी करें',
    drawerDirectivePlaceholder: 'नोडल अधिकारी के लिए आवश्यक निर्देश दर्ज करें...',
    drawerSubmitDirective: 'आदेश सुरक्षित करें',
    drawerActionResolve: 'निराकृत चिह्नित करें',
    drawerActionEscalate: 'वरिष्ठ अधिकारी को भेजें',
    drawerActionReopen: 'जांच पुनः प्रारंभ करें',
    drawerTabOverview: 'अवलोकन',
    drawerTabTimeline: 'इतिहास',
    drawerTabAi: 'एआई अंतर्दृष्टि',
    drawerTabActions: 'आदेश',

    // Extra labels
    overviewTab: 'मामला अवलोकन',
    timelineTab: 'कार्रवाई इतिहास',
    aiNlpTab: 'एआई विश्लेषण',
    actionsTab: 'प्रत्यक्ष कार्रवाई',
    grievanceStatement: 'शिकायत विवरण',
    complainantDetails: 'नागरिक विवरण',
    administrativeJurisdiction: 'प्रशासनिक कार्यक्षेत्र',
    designatedNodalOfficer: 'नियुक्त नोडल अधिकारी',
    slaWindow: 'समय सीमा अवधि',
    aiRecommendation: 'एआई अनुशंसित कदम',
    registeredDate: 'पंजीकृत तिथि',
    lastUpdated: 'अंतिम अपडेट',
    markResolved: 'समाधान चिह्नित करें',
    escalate: 'सचिव को भेजें',
    reopen: 'जांच पुनः प्रारंभ करें',
    directExecutiveAction: 'कार्यकारी कार्रवाई',
    logOfficialNote: 'आधिकारिक निर्देश नोट जारी करें',
    logNotePlaceholder: 'नोडल अधिकारी के लिए बाध्यकारी आदेश दर्ज करें...',
    saveDirective: 'निर्देश सुरक्षित करें',
    customComplaintTitle: 'नई शिकायत दर्ज करें',
    customComplaintSubtitle: 'संबंधित मंत्रालय और शिकायत का विवरण दर्ज कर सीधे व्हाट्सएप बॉट द्वारा भेजें।',
    selectMinistry: 'मंत्रालय / विभाग चुनें',
    complainantName: 'नागरिक का नाम',
    mobileNumber: 'मोबाइल नंबर',
    stateSelect: 'राज्य चुनें',
    districtInput: 'जिला',
    complaintText: 'शिकायत का विषय एवं विवरण',
    submitToWhatsApp: 'व्हाट्सएप बॉट द्वारा दर्ज करें',
  },

  mr: {
    // Brand & Header
    appTitle: 'ग्रीव्हन्सआयक्यू',
    appSubtitle: 'तक्रार निवारण सहाय्यक',
    welcomeExecutive: 'स्वागत आहे, क्रिश जोशी!',
    portalSubtitle: 'डीएआरपीजी केंद्रीय लोक तक्रार निवारण व सनियंत्रण प्रणाली',
    locationName: 'केंद्रीय सचिवालय, नवी दिल्ली',
    searchPlaceholder: 'नोंदणी क्रमांक, नागरिकाचे नाव, जिल्हा किंवा विषय शोधा...',
    incidentAlerts: 'वेळ मर्यादा उल्लंघन अलर्ट',
    pendingCases: 'प्रलंबित',
    noRecordsFound: 'कोणतीही तक्रार सापडली नाही.',
    markRead: 'वाचले म्हणून चिन्हांकित करा',
    newAlerts: 'नवीन सूचना',
    nationalEscalationDesk: 'राष्ट्रीय नियंत्रण कक्ष • समन्वय सक्रिय',
    recordsCount: 'एकूण नोंदी:',

    // Sidebar Tabs
    tabDashboard: 'डॅशबोर्ड',
    tabDashboardSub: 'विहंगावलोकन आणि मुख्य मेट्रिक्स',
    tabMaps: 'भौगोलिक नकाशा',
    tabMapsSub: 'जिल्हा आणि एसएलए झोन',
    tabGrievances: 'तक्रार निर्देशिका',
    tabGrievancesSub: 'नागरिक प्रकरणे आणि निवारण',
    tabPredictive: 'एआई आणि अंदाज',
    tabPredictiveSub: 'कामाचा अंदाज व कल',
    tabWhatsAppBot: 'व्हॉट्सअॅप एआय बॉट',
    tabWhatsAppBotSub: 'नागरिक तक्रार नोंदणी',
    futureIntegrationBadge: 'प्रोटोटाइप',
    nationalNode: 'डीएआरपीजी राष्ट्रीय केंद्र सक्रिय',

    // Dashboard Page
    nationalOverview: 'राष्ट्रीय विहंगावलोकन',
    deepDiveGis: 'सविस्तर भौगोलिक नकाशा पहा',
    slaResolutionRate: 'वेळेत निवारण दर',
    targetMet: 'लक्ष्य पूर्ण',
    statutoryCompliance: '15 केंद्रांमध्ये >85% कायदेशीर अनुपालन पूर्ण झाले',
    citizenRedressals: 'पूर्ण झालेली नागरिक तक्रार निवारणे',
    highVolume: 'मोठी संख्या',
    quarterGrowth: '+12.4% मागील तिमाहीपेक्षा जास्त',
    viewRegistry: 'तक्रार निर्देशिका पहा →',
    todaysActionPlan: 'आजची कृती योजना',
    activeTasks: 'कार्ये',
    takeAction: 'कृती करा',
    impact: 'प्रभाव',
    todayLabel: 'आज',
    pendingBacklog: 'प्रलंबित तक्रारी',
    slaCompliance: 'वेळ मर्यादा अनुपालन',
    regionalHotspots: 'संवेदनशील क्षेत्र',
    resetAllIndia: 'संपूर्ण भारताचा नकाशा पहा',
    districtBreakdown: 'जिल्हावार माहिती',
    jurisdictionsCount: 'जिल्हे',
    close: 'बंद करा',

    // Table Headers
    thDistrict: 'जिल्हा',
    thState: 'राज्य',
    thPending: 'प्रलंबित',
    thResolved: 'निवारण झाले',
    thSlaCompliance: 'वेळेत निवारण',
    thPrimaryIssue: 'प्रमुख समस्या',
    thDocketId: 'नोंदणी क्रमांक',
    thCitizen: 'नागरिकाचे नाव',
    thCategory: 'श्रेणी',
    thJurisdiction: 'कार्यक्षेत्र',
    thDepartment: 'विभाग',
    thPriority: 'प्राधान्य',
    thStatus: 'स्थिती',
    thSlaStatus: 'वेळ मर्यादा',
    thAssignedOfficer: 'नेमलेले अधिकारी',
    thDate: 'नोंदणी दिनांक',
    thRiskLevel: 'धोका पातळी',
    thActions: 'कारवाई',

    // Filters
    filterState: 'राज्य / केंद्रशासित प्रदेश',
    filterDistrict: 'जिल्हा',
    filterDepartment: 'विभाग',
    filterPriority: 'प्राधान्य',
    filterStatus: 'स्थिती',
    filterRiskLevel: 'धोका पातळी',
    filterAllStates: 'सर्व राज्ये (15)',
    filterAllDistricts: 'सर्व जिल्हे',
    filterAllDepartments: 'सर्व विभाग (10)',
    filterAllPriorities: 'सर्व प्राधान्यक्रम',
    filterAllStatuses: 'सर्व स्थिती',
    filterAllRisks: 'सर्व धोका पातळी',
    filterSelectStateFirst: 'प्रथम राज्य निवडा',
    activeFilters: 'सक्रिय फिल्टर्स:',
    resetFilters: 'फिल्टर काढा',

    // Time Horizon Filter (for Grievance Directory)
    timeHorizon: 'कालमर्यादा:',
    horizon7d: 'मागील ७ दिवस',
    horizon30d: 'मागील ३० दिवस',
    horizon90d: 'मागील ९० दिवस',
    horizonThisYear: 'या वर्षी (२०२६)',
    horizonAllTime: 'सर्व नोंदी',

    // Status Tab Counts & Badges
    statusAll: 'सर्व प्रकरणे',
    statusUnderReview: 'पुनरावलोकनाखाली',
    statusInvestigation: 'तपास सुरू',
    statusActionTaken: 'कारवाई केली',
    statusResolved: 'निवारण झाले',
    statusAppealed: 'पुनर्विचार अर्ज',
    statusClosed: 'बंद',
    statusRegistered: 'नोंदणीकृत',
    criticalRisk: 'अति-गंभीर',

    // Priorities & SLA & Risk
    priorityCritical: 'अति-तातडीचे',
    priorityHigh: 'उच्च',
    priorityMedium: 'मध्यम',
    priorityLow: 'सामान्य',
    slaOnTrack: 'वेळेत',
    slaAtRisk: 'धोक्यात',
    slaCritical: 'अति-विलंब',
    slaBreached: 'मुदत संपली',
    riskCritical: 'अति-गंभीर धोका',
    riskHigh: 'उच्च धोका',
    riskMedium: 'मध्यम धोका',
    riskLow: 'सामान्य धोका',

    // Pagination & Directory Controls
    showingResults: 'दाखवत आहे',
    ofTotal: 'एकूण पैकी',
    previous: 'मागे',
    next: 'पुढे',
    perPage: 'प्रति पृष्ठ',
    selectedItems: 'निवडलेले',
    markResolvedBulk: 'निवारण झाले चिन्हांकित करा',
    escalateBulk: 'वरिष्ठ समितीकडे पाठवा',
    columnOptions: 'कॉलम निवडा',
    clearSelection: 'निवड रद्द करा',
    viewDetails: 'तपशील पहा',

    // Geospatial Map Page
    geospatialTitle: 'भौगोलिक विश्लेषण आणि प्रादेशिक क्षेत्र',
    geospatialSubtitle: 'प्रलंबित तक्रारी, वेळ मर्यादा अनुपालन आणि संवेदनशील भागांच्या देखरेखीसाठी नकाशा.',
    monitoredDistricts: 'निरीक्षणाखालील जिल्हे',
    acrossStates: '३६ राज्ये/केंद्रशासित प्रदेशांमध्ये',
    highestBacklogState: 'सर्वाधिक प्रलंबित तक्रारींचे राज्य',
    topSlaPerformer: 'वेळेत निवारण करणारे अव्वल राज्य',
    aiHotspotClusters: 'संवेदनशील क्षेत्र गट',
    focusState: 'राज्य निवडा:',
    nationalView: 'संपूर्ण भारत (राष्ट्रीय पातळी)',
    districtDetails: 'जिल्हा तपशील',
    nodalOfficer: 'नोडल अधिकारी',
    avgResolutionTime: 'सरासरी निवारण वेळ',
    citizenSentiment: 'नागरिक समाधान',

    // Predictive & Time Horizon Page
    predictiveTitle: 'कामाचा अंदाज व कालमर्यादा विश्लेषण',
    predictiveSubtitle: 'आगामी महिन्यांतील तक्रारींची संभाव्य संख्या, मुदत संपण्याचा धोका व कर्मचारी गरज याचा अंदाज.',
    forecastVolumeChart: 'संभाव्य तक्रारींची संख्या (पुढील महिने)',
    predictedCases: 'अंदाजित प्रकरणे',
    lowerConfidence: 'किमान अंदाज',
    upperConfidence: 'कमाल अंदाज',
    scenarioSimulation: 'धोरण व नियोजन सिम्युलेशन',
    simulationDesc: 'कर्मचारी संख्या आणि तंत्रज्ञानाचा प्रभाव तपासण्यासाठी खालील पर्याय बदला.',
    staffingAdjustment: 'कर्मचारी संख्येत बदल (%):',
    inflowSurgeRate: 'तक्रारींमध्ये संभाव्य वाढ (%):',
    automationAdoption: 'एआय द्वारे स्वयंचलित हाताळणी (%):',
    projectedBreachRate: 'अंदाजित मुदत उल्लंघन दर:',
    projectedLatency: 'अंदाजित सरासरी निवारण वेळ:',
    workforceHealth: 'कर्मचाऱ्यांवरील कामाचा ताण:',
    seasonalPatternTitle: 'हंगामी कल',
    seasonalPatternDesc: 'शेती हंगाम आणि आर्थिक वर्षाच्या शेवटी तक्रारींमध्ये वाढ दिसून येते.',

    // WhatsApp AI Bot Page (Marked as Future Integration / Demo)
    whatsappBotTitle: 'व्हॉट्सअॅप एआय तक्रार सहाय्यक',
    whatsappBotSubtitle: 'नागरिकांसाठी बहुभाषिक तक्रार नोंदणी, व्हॉइस नोट सुविधा आणि जलद नोंदणी क्रमांक.',
    futureIntegrationNotice: 'भावी एकत्रीकरण — फक्त प्रात्यक्षिक प्रोटोटाइप',
    demoPrototypeBadge: 'प्रात्यक्षिक प्रोटोटाइप',
    demoPrototypeDesc: 'हे एक प्रात्यक्षिक प्रोटोटाइप आहे, जे भविष्यात ग्रीव्हन्सआयक्यू सोबत व्हॉट्सअॅप जोडणी कसे काम करेल हे दर्शवते.',
    verifiedCitizenChat: 'अधिकृत तक्रार सहाय्यक • नागरिकांसाठी सेवा',
    officialBotOnline: 'अधिकृत डीएआरपीजी सहाय्यक • ऑनलाईन',
    encryptionNotice: 'सर्व संदेश सुरक्षित असून ग्रीव्हन्सआयक्यू प्रणालीमध्ये नोंदवले जातात.',
    voiceNoteSimulation: 'व्हॉइस नोट पाठवा',
    typeMessage: 'मराठी, हिंदी किंवा इंग्रजीमध्ये संदेश किंवा तक्रार लिहा...',
    send: 'पाठवा',
    voiceTranscribed: 'व्हॉइस नोटचे मजकुरात रूपांतर झाले',
    botAnalyzing: 'ग्रीव्हन्सआयक्यू एआय तक्रारीचे विश्लेषण करत आहे...',
    aiExtractionTitle: 'एआय द्वारे तक्रारीचे स्वयंचलित वर्गीकरण',
    aiExtractionDesc: 'तक्रारीतून मिळालेली महत्त्वाची माहिती त्वरित नोंदणीसाठी तयार आहे.',
    generatedDocketId: 'नोंदणी क्रमांक:',
    assignedDepartment: 'संबंधित विभाग:',
    categoryIssue: 'तक्रारीचा प्रकार:',
    urgencyLevel: 'प्राधान्य पातळी:',
    inspectInCrm: 'तक्रार निर्देशिकेत पहा →',
    syncedDocketsTitle: 'या सत्रात नोंदवलेल्या तक्रारी',
    docketsLodgedCount: 'नोंदणीकृत',
    noBotCasesYet: 'या सत्रात अजून कोणतीही तक्रार नोंदवलेली नाही. संदेश टाईप करा किंवा पर्याय निवडा.',
    viewCrm: 'निर्देशिकेत पहा',
    quickOptPmkisan: '🌾 पीएम-किसान निधी हप्ता मिळाला नाही',
    quickOptRoad: '🛣️ गावातील रस्ता दुरुस्ती समस्या',
    quickOptPower: '⚡ वीज पुरवठा व ट्रान्सफॉर्मर बिघाड',
    quickOptTrack: '🔍 तक्रारीची स्थिती तपासा',

    // Detail Drawer
    drawerCitizenInfo: 'नागरिकाचा तपशील',
    drawerPhone: 'फोन नंबर',
    drawerEmail: 'ईमेल पत्ता',
    drawerAddress: 'पत्ता / ठिकाण',
    drawerCaseDetails: 'तक्रारीची मुख्य माहिती',
    drawerDescription: 'तक्रारीचे संपूर्ण वर्णन',
    drawerAssignedOfficer: 'नेमलेले नोडल अधिकारी',
    drawerTimeline: 'कारवाई व इतिहास',
    drawerAiAssessment: 'एआय विश्लेषण',
    drawerRecommendedAction: 'पुढील शिफारस केलेली कृती',
    drawerOfficialDirectives: 'अधिकृत आदेश व सूचना',
    drawerLogDirective: 'नवीन आदेश नोंदवा',
    drawerDirectivePlaceholder: 'नोडल अधिकाऱ्यांसाठी सूचना प्रविष्ट करा...',
    drawerSubmitDirective: 'आदेश जतन करा',
    drawerActionResolve: 'निवारण झाले म्हणून नोंदवा',
    drawerActionEscalate: 'वरिष्ठ अधिकाऱ्याकडे पाठवा',
    drawerActionReopen: 'तपास पुन्हा सुरू करा',
    drawerTabOverview: 'माहिती',
    drawerTabTimeline: 'इतिहास',
    drawerTabAi: 'एआय विश्लेषण',
    drawerTabActions: 'आदेश',

    // Extra labels
    overviewTab: 'प्रकरण माहिती',
    timelineTab: 'कार्रवाई इतिहास',
    aiNlpTab: 'एआय विश्लेषण',
    actionsTab: 'थेट कृती',
    grievanceStatement: 'तक्रार वर्णन',
    complainantDetails: 'नागरिक माहिती',
    administrativeJurisdiction: 'प्रशासकीय कार्यक्षेत्र',
    designatedNodalOfficer: 'नेमलेले नोडल अधिकारी',
    slaWindow: 'वेळ मर्यादा कालावधी',
    aiRecommendation: 'एआय शिफारस',
    registeredDate: 'नोंदणी दिनांक',
    lastUpdated: 'शेवटचे अद्यतन',
    markResolved: 'निवारण झाले नोंदवा',
    escalate: 'सचिवांकडे पाठवा',
    reopen: 'तपास पुन्हा सुरू करा',
    directExecutiveAction: 'कार्यकारी कृती',
    logOfficialNote: 'अधिकृत निर्देश नोंदवा',
    logNotePlaceholder: 'नोडल अधिकाऱ्यांसाठी बंधनकारक सूचना प्रविष्ट करा...',
    saveDirective: 'निर्देश जतन करा',
    customComplaintTitle: 'नवीन तक्रार नोंदवा',
    customComplaintSubtitle: 'संबंधित मंत्रालय आणि तक्रारीचा तपशील निवडून थेट व्हॉट्सअॅप बॉट द्वारे नोंदवा.',
    selectMinistry: 'मंत्रालय / विभाग निवडा',
    complainantName: 'नागरिकाचे नाव',
    mobileNumber: 'मोबाईल नंबर',
    stateSelect: 'राज्य निवडा',
    districtInput: 'जिल्हा',
    complaintText: 'तक्रारीचा विषय आणि सविस्तर माहिती',
    submitToWhatsApp: 'व्हॉट्सअॅप बॉट द्वारे नोंदवा',
  },
};

// Data Localization Mappings for Grievance Directory & Executive Overview
export const CATEGORY_TRANSLATIONS: Record<string, Record<AppLanguage, string>> = {
  'Financial Services': {
    en: 'Financial Services',
    hi: 'वित्तीय सेवाएं व बैंकिंग',
    mr: 'वित्तीय सेवा व बँकिंग',
  },
  'Agriculture & Farmers Welfare': {
    en: 'Agriculture & Farmers Welfare',
    hi: 'कृषि एवं किसान कल्याण',
    mr: 'कृषी व शेतकरी कल्याण',
  },
  'Electricity / Power': {
    en: 'Electricity / Power',
    hi: 'विद्युत एवं ऊर्जा',
    mr: 'वीज व ऊर्जा पुरवठा',
  },
  'Road Infrastructure': {
    en: 'Road Infrastructure',
    hi: 'सड़क एवं राजमार्ग अवसंरचना',
    mr: 'रस्ते व महामार्ग पायाभूत सुविधा',
  },
  'Consumer Affairs & PDS': {
    en: 'Consumer Affairs & PDS',
    hi: 'उपभोक्ता मामले एवं राशन (PDS)',
    mr: 'ग्राहक संरक्षण व रेशन वितरण (PDS)',
  },
  'Health & Family Welfare': {
    en: 'Health & Family Welfare',
    hi: 'स्वास्थ्य एवं परिवार कल्याण',
    mr: 'आरोग्य व कुटुंब कल्याण',
  },
  'Railways': {
    en: 'Railways',
    hi: 'भारतीय रेलवे',
    mr: 'भारतीय रेल्वे',
  },
  'Rural Development': {
    en: 'Rural Development',
    hi: 'ग्रामीण विकास',
    mr: 'ग्रामीण विकास',
  },
  'Telecommunications': {
    en: 'Telecommunications',
    hi: 'दूरसंचार विभाग',
    mr: 'दूरसंचार विभाग',
  },
  'Housing & Urban Affairs': {
    en: 'Housing & Urban Affairs',
    hi: 'आवासन एवं शहरी कार्य',
    mr: 'गृहनिर्माण व नगर विकास',
  },
};

export const DEPARTMENT_TRANSLATIONS: Record<string, Record<AppLanguage, string>> = {
  'Department of Financial Services': {
    en: 'Department of Financial Services',
    hi: 'वित्तीय सेवा विभाग (DFS)',
    mr: 'वित्तीय सेवा विभाग (DFS)',
  },
  'Ministry of Agriculture & Farmers Welfare': {
    en: 'Ministry of Agriculture & Farmers Welfare',
    hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    mr: 'कृषी व शेतकरी कल्याण मंत्रालय',
  },
  'Ministry of Power': {
    en: 'Ministry of Power',
    hi: 'विद्युत मंत्रालय',
    mr: 'ऊर्जा मंत्रालय',
  },
  'Ministry of Road Transport & Highways': {
    en: 'Ministry of Road Transport & Highways',
    hi: 'सड़क परिवहन एवं राजमार्ग मंत्रालय (NHAI)',
    mr: 'रस्ते वाहतूक व महामार्ग मंत्रालय (NHAI)',
  },
  'Department of Consumer Affairs (DoCA)': {
    en: 'Department of Consumer Affairs (DoCA)',
    hi: 'उपभोक्ता मामले विभाग (DoCA)',
    mr: 'ग्राहक संरक्षण विभाग (DoCA)',
  },
  'Ministry of Health & Family Welfare': {
    en: 'Ministry of Health & Family Welfare',
    hi: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय',
    mr: 'आरोग्य व कुटुंब कल्याण मंत्रालय',
  },
  'Ministry of Railways': {
    en: 'Ministry of Railways',
    hi: 'रेल मंत्रालय',
    mr: 'रेल्वे मंत्रालय',
  },
  'Department of Rural Development': {
    en: 'Department of Rural Development',
    hi: 'ग्रामीण विकास विभाग',
    mr: 'ग्रामीण विकास विभाग',
  },
  'Department of Telecommunications': {
    en: 'Department of Telecommunications',
    hi: 'दूरसंचार विभाग (DoT)',
    mr: 'दूरसंचार विभाग (DoT)',
  },
  'Ministry of Housing & Urban Affairs': {
    en: 'Ministry of Housing & Urban Affairs',
    hi: 'आवासन और शहरी कार्य मंत्रालय',
    mr: 'गृहनिर्माण व नगर विकास मंत्रालय',
  },
};

export const STATUS_TRANSLATIONS: Record<string, Record<AppLanguage, string>> = {
  'Under Review': {
    en: 'Under Review',
    hi: 'समीक्षाधीन',
    mr: 'पुनरावलोकनाखाली',
  },
  'Investigation': {
    en: 'Investigation',
    hi: 'जांच जारी',
    mr: 'तपास सुरू',
  },
  'Action Taken': {
    en: 'Action Taken',
    hi: 'कार्रवाई की गई',
    mr: 'कार्रवाई केली',
  },
  'Resolved': {
    en: 'Resolved',
    hi: 'निराकृत',
    mr: 'निवारण झाले',
  },
  'Appealed': {
    en: 'Appealed',
    hi: 'पुनर्विचारित',
    mr: 'पुनर्विचार अर्ज',
  },
  'Closed': {
    en: 'Closed',
    hi: 'बंद',
    mr: 'बंद',
  },
};

export const PRIORITY_TRANSLATIONS: Record<string, Record<AppLanguage, string>> = {
  'Critical': {
    en: 'Critical',
    hi: 'अति-गंभीर',
    mr: 'अति-तातडीचे',
  },
  'High': {
    en: 'High',
    hi: 'उच्च',
    mr: 'उच्च',
  },
  'Medium': {
    en: 'Medium',
    hi: 'मध्यम',
    mr: 'मध्यम',
  },
  'Low': {
    en: 'Low',
    hi: 'सामान्य',
    mr: 'सामान्य',
  },
};

export const SLA_TRANSLATIONS: Record<string, Record<AppLanguage, string>> = {
  'On Track': {
    en: 'On Track',
    hi: 'समय पर',
    mr: 'वेळेत',
  },
  'At Risk': {
    en: 'At Risk',
    hi: 'जोखिम में',
    mr: 'धोक्यात',
  },
  'Critical': {
    en: 'Critical',
    hi: 'अति-विलंब',
    mr: 'अति-विलंब',
  },
  'Breached': {
    en: 'Breached',
    hi: 'समय सीमा समाप्त',
    mr: 'मुदत संपली',
  },
};

export const STATE_TRANSLATIONS: Record<string, Record<AppLanguage, string>> = {
  'Maharashtra': { en: 'Maharashtra', hi: 'महाराष्ट्र', mr: 'महाराष्ट्र' },
  'Uttar Pradesh': { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश', mr: 'उत्तर प्रदेश' },
  'Bihar': { en: 'Bihar', hi: 'बिहार', mr: 'बिहार' },
  'Madhya Pradesh': { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश', mr: 'मध्य प्रदेश' },
  'Rajasthan': { en: 'Rajasthan', hi: 'राजस्थान', mr: 'राजस्थान' },
  'Karnataka': { en: 'Karnataka', hi: 'कर्नाटक', mr: 'कर्नाटक' },
  'Tamil Nadu': { en: 'Tamil Nadu', hi: 'तमिलनाडु', mr: 'तमिळनाडू' },
  'West Bengal': { en: 'West Bengal', hi: 'पश्चिम बंगाल', mr: 'पश्चिम बंगाल' },
  'Gujarat': { en: 'Gujarat', hi: 'गुजरात', mr: 'गुजरात' },
  'Andhra Pradesh': { en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश', mr: 'आंध्र प्रदेश' },
  'Telangana': { en: 'Telangana', hi: 'तेलंगाना', mr: 'तेलंगणा' },
  'Kerala': { en: 'Kerala', hi: 'केरल', mr: 'केरळ' },
  'Punjab': { en: 'Punjab', hi: 'पंजाब', mr: 'पंजाब' },
  'Haryana': { en: 'Haryana', hi: 'हरियाणा', mr: 'हरियाणा' },
  'Delhi NCT': { en: 'Delhi NCT', hi: 'दिल्ली राष्ट्रीय राजधानी क्षेत्र', mr: 'दिल्ली राष्ट्रीय राजधानी क्षेत्र' },
  'Odisha': { en: 'Odisha', hi: 'ओडिशा', mr: 'ओडिशा' },
  'Assam': { en: 'Assam', hi: 'असम', mr: 'आसाम' },
  'Jharkhand': { en: 'Jharkhand', hi: 'झारखंड', mr: 'झारखंड' },
};

export function getLocalizedState(state: string, lang: string = 'en'): string {
  return STATE_TRANSLATIONS[state]?.[lang as AppLanguage] || state;
}

export function getLocalizedCategory(category: string, lang: string = 'en'): string {
  return CATEGORY_TRANSLATIONS[category]?.[lang as AppLanguage] || category;
}

export function getLocalizedDepartment(dept: string, lang: string = 'en'): string {
  return DEPARTMENT_TRANSLATIONS[dept]?.[lang as AppLanguage] || dept;
}

export function getLocalizedStatus(status: string, lang: string = 'en'): string {
  return STATUS_TRANSLATIONS[status]?.[lang as AppLanguage] || status;
}

export function getLocalizedPriority(p: string, lang: string = 'en'): string {
  return PRIORITY_TRANSLATIONS[p]?.[lang as AppLanguage] || p;
}

export function getLocalizedSLA(sla: string, lang: string = 'en'): string {
  return SLA_TRANSLATIONS[sla]?.[lang as AppLanguage] || sla;
}

