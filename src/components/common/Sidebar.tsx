import React from 'react';
import {
  LayoutDashboard,
  MapPin,
  FileText,
  TrendingUp,
  Bot,
  Database,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Shield,
  HelpCircle,
} from 'lucide-react';
import { AppLanguage, TRANSLATIONS } from '../../utils/translations';

export type NavTabId =
  | 'overview'
  | 'maps'
  | 'grievances'
  | 'insights'
  | 'whatsapp_bot'
  | 'district'
  | 'predictive'
  | 'sla'
  | 'department'
  | 'sentiment'
  | 'bottleneck'
  | 'recommendations'
  | 'reports'
  | 'settings';

interface SidebarProps {
  activeTab: NavTabId;
  onTabChange: (tab: NavTabId) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  slaBreachCount: number;
  criticalCasesCount: number;
  recommendationsCount: number;
  language: AppLanguage;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen = false,
  onCloseMobile,
  slaBreachCount,
  criticalCasesCount,
  recommendationsCount,
  language,
}) => {
  const t = TRANSLATIONS[language];

  const navItems = [
    {
      id: 'overview' as NavTabId,
      label: t.tabDashboard || 'Dashboard',
      subtitle: language === 'hi' ? 'प्रशासनिक अवलोकन व विश्लेषण' : language === 'mr' ? 'प्रशासकीय आढावा' : 'Farm overview & insights',
      icon: <LayoutDashboard size={19} />,
    },
    {
      id: 'maps' as NavTabId,
      label: t.tabMaps || 'Geospatial Radar',
      subtitle: language === 'hi' ? 'नक्शा व हॉटस्पॉट सिमुलेशन' : language === 'mr' ? 'नकाशा व हॉटस्पॉट' : 'Simulate crop & hotspot outcomes',
      icon: <MapPin size={19} />,
    },
    {
      id: 'grievances' as NavTabId,
      label: t.tabGrievances || 'Resources & Grievances',
      subtitle: language === 'hi' ? 'सरकारी योजनाएं व शिकायतें' : language === 'mr' ? 'शासकीय योजना व तक्रारी' : 'Government schemes & cases',
      icon: <FileText size={19} />,
      badge: criticalCasesCount > 0 ? `${criticalCasesCount}` : undefined,
    },
    {
      id: 'insights' as NavTabId,
      label: t.tabPredictive || 'ML Analytics (20k Dataset)',
      subtitle: language === 'hi' ? 'पूर्वानुमान व यू-एस-ई स्कोर' : language === 'mr' ? 'अंदाज व विश्लेषण' : 'Surge forecast & tri-factor model',
      icon: <TrendingUp size={19} />,
    },
    {
      id: 'whatsapp_bot' as NavTabId,
      label: 'CPGRAMS AI Assistant',
      subtitle: language === 'hi' ? 'नागरिक संवाद व बॉट' : language === 'mr' ? 'नागरिक संवाद बॉट' : 'Intelligent citizen chatbot',
      icon: <Bot size={19} />,
      isNew: true,
      newBadgeLabel: 'Active',
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          id="sidebar-mobile-backdrop"
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden animate-in fade-in duration-150"
        />
      )}

      <aside
        id="app-sidebar"
        className={`bg-white border-r border-slate-200/80 flex flex-col justify-between shrink-0 transition-all duration-300 z-40 lg:z-20 ${
          isMobileOpen
            ? 'fixed inset-y-0 left-0 w-72 shadow-2xl flex'
            : 'hidden lg:flex'
        } ${isCollapsed && !isMobileOpen ? 'lg:w-20' : 'lg:w-72'}`}
      >
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {/* App Brand / Identity Badge with Forest Green theme */}
          <div className="flex items-center gap-3 px-1 pt-1">
            <div className="w-10 h-10 bg-[#15803d] rounded-xl flex items-center justify-center text-white shadow-xs shrink-0">
              <Shield size={20} className="text-white" />
            </div>
            {(!isCollapsed || isMobileOpen) && (
              <div className="overflow-hidden">
                <h2 className="text-sm font-bold text-slate-900 leading-tight truncate">
                   GrievanceIQ
                </h2>
                <p className="text-[11px] text-slate-500 font-medium truncate">
                  AI Grievance Co-pilot
                </p>
              </div>
            )}
          </div>

          {/* Location / Jurisdictional Pill matching Image 1 & 2 */}
          {(!isCollapsed || isMobileOpen) && (
            <div className="bg-[#f4f7f4] text-slate-700 rounded-xl px-3 py-2 flex items-center gap-2 text-xs border border-[#e2ece2] transition-colors">
              <MapPin size={14} className="text-[#15803d] shrink-0" />
              <span className="truncate text-xs font-semibold text-slate-700">
                {t.locationName || 'Pune, Maharashtra'}
              </span>
            </div>
          )}

          {/* Navigation Menu Links with Vibrant Forest Green Active Tab */}
          <nav className="space-y-1.5 pt-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    if (isMobileOpen && onCloseMobile) onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl transition-all cursor-pointer text-left select-none ${
                    isActive
                      ? 'bg-[#15803d] text-white shadow-xs font-bold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium'
                  }`}
                  title={isCollapsed && !isMobileOpen ? item.label : undefined}
                >
                  <div className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-600'}`}>
                    {item.icon}
                  </div>
                  {(!isCollapsed || isMobileOpen) && (
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs tracking-tight truncate font-semibold">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span
                            className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold font-mono shrink-0 ${
                              isActive
                                ? 'bg-white/25 text-white'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {item.isNew && (
                          <span
                            className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0 ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {item.newBadgeLabel}
                          </span>
                        )}
                      </div>
                      <p className={`text-[10px] truncate mt-0.5 ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                        {item.subtitle}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Need Help? Ask AI Assistant Card (Matching Image 1 & 2 bottom left) */}
          {(!isCollapsed || isMobileOpen) && (
            <div className="mt-6 p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#15803d] flex items-center justify-center">
                <Sparkles size={16} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Need Help?</h4>
                <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                  Get personalized grievance advice from our AI assistant
                </p>
              </div>
              <button
                onClick={() => {
                  onTabChange('whatsapp_bot');
                  if (isMobileOpen && onCloseMobile) onCloseMobile();
                }}
                className="w-full py-2 px-3 bg-[#f5b73d] hover:bg-[#eab308] text-slate-950 font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Ask AI Assistant</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer info & collapse toggle */}
        <div className="p-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          {(!isCollapsed || isMobileOpen) && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#15803d] animate-pulse"></div>
              <span className="text-[11px] font-medium text-slate-600">20k ML Node Live</span>
            </div>
          )}

          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-auto cursor-pointer"
            aria-label={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </aside>
    </>
  );
};

