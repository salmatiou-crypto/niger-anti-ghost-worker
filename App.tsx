
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { User, UserRole, Employee } from './types';
import { Auth } from './views/Auth';
import { Sidebar } from './components/Sidebar';
import { PublicDashboard } from './views/PublicDashboard';
import { StaffOfficerDashboard } from './views/StaffOfficerDashboard';
import { ExecutiveDashboard } from './views/ExecutiveDashboard';
import { AdminDashboard } from './views/AdminDashboard';
import { WorkAreaManagement } from './views/WorkAreaManagement';
import { HROperations } from './views/HROperations';
import { Profile } from './views/Profile';
import { IntelligenceReports } from './views/IntelligenceReports';
import { Settings as SettingsView } from './views/Settings';
import { RetirementManager } from './views/RetirementManager';
import { DeskOfficerDashboard } from './views/DeskOfficerDashboard';
import { DirectorDashboard } from './views/DirectorDashboard';
import { PermanentSecretaryDashboard } from './views/PermanentSecretaryDashboard';
import { CommissionerDashboard } from './views/CommissionerDashboard';
import { MinistryAdminDashboard } from './views/MinistryAdminDashboard';
import { AgencyAdminDashboard } from './views/AgencyAdminDashboard';
import { TransparencyDashboard } from './views/TransparencyDashboard';
import { VerificationDashboard } from './views/VerificationDashboard';
import { FinancePayrollDashboard } from './views/FinancePayrollDashboard';
import { AttendanceDashboard } from './views/AttendanceDashboard';
import { RetirementManagementDashboard } from './views/RetirementManagementDashboard';
import { PayrollIntelligenceDashboard } from './views/PayrollIntelligenceDashboard';
import { AuditInvestigationDashboard } from './views/AuditInvestigationDashboard';
import { AttendanceHistory } from './views/AttendanceHistory';
import { RotateCcw, Sun, Moon, Search, Command, X, Users, Building2, ChevronLeft, ChevronRight, FileText, ShieldAlert, CheckCircle, Download, Loader2, AlertCircle, ShieldCheck, Lock, Home } from 'lucide-react';
import { getSystemSettings, globalSearch, getEmployees } from './services/dataService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [forcePublicView, setForcePublicView] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const [modalConfig, setModalConfig] = useState<{ isOpen: boolean; type: string; title: string; data?: any } | null>(null);
  const [settings, setSettings] = useState(getSystemSettings());
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === '/' && !isSearchOpen) { e.preventDefault(); setIsSearchOpen(true); }
        if (e.key === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setIsSearchOpen(true); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  useEffect(() => {
    const handleSettingsUpdate = () => { setSettings(getSystemSettings()); };
    window.addEventListener('settings-updated', handleSettingsUpdate);
    return () => window.removeEventListener('settings-updated', handleSettingsUpdate);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) { root.classList.add('dark'); localStorage.setItem('theme', 'dark'); }
    else { root.classList.remove('dark'); localStorage.setItem('theme', 'light'); }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    if (loggedInUser.role === UserRole.INTERNAL_AUDITOR) setCurrentPage('audit-investigation');
    else if (loggedInUser.role === UserRole.PAYROLL_INTEL_OFFICER) setCurrentPage('payroll-intelligence');
    else setCurrentPage('dashboard');
    setForcePublicView(false);
  };

  const handleLogout = () => { setUser(null); setForcePublicView(false); };

  const handleUndo = () => {
      if(confirm("Undo last major system change? This will revert the recent update.")) {
          alert("System restoring to previous checkpoint...");
          window.location.reload();
      }
  };

  const triggerAction = (type: string, title: string, data?: any) => {
      setModalConfig({ isOpen: true, type, title, data });
  };

  if (!user) {
    return <Auth onLogin={handleLogin} logoUrl={settings.logoUrl} watermarkUrl={settings.watermarkUrl} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
  }

  // --- GOVERNMENT-GRADE IDENTITY GATE ---
  const isProtectedPage = currentPage !== 'transparency' && currentPage !== 'profile';
  if (user.identityStatus !== 'VERIFIED' && isProtectedPage) {
      return (
        <div className="min-h-screen bg-slate-200 dark:bg-slate-900 flex items-center justify-center p-8 transition-colors duration-500">
            <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-[3rem] p-12 shadow-2xl text-center border border-slate-200 dark:border-slate-700">
                <div className="h-20 w-20 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-8 text-amber-600">
                    <Lock className="h-10 w-10" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-4">Privilege Restricted</h2>
                <p className="text-sm text-slate-500 leading-relaxed font-medium mb-10">
                    Your current identity state is <span className="font-black text-amber-600 uppercase">{user.identityStatus.replace('_', ' ')}</span>. 
                    Authorized access to the Command Center requires a verified biometric profile.
                </p>
                <div className="space-y-3">
                    <button onClick={() => setCurrentPage('transparency')} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest active:scale-95 transition-all">View State Transparency</button>
                    <button onClick={handleLogout} className="w-full py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-rose-500 transition-colors">Return to Entry</button>
                </div>
            </div>
        </div>
      );
  }

  const renderContent = () => {
    if (forcePublicView || currentPage === 'transparency') return <TransparencyDashboard user={user} />;
    if (currentPage === 'profile') return <Profile user={user} />;

    if (user.role === UserRole.CIVIL_SERVANT) {
        if (currentPage === 'attendance') return <AttendanceHistory user={user} onBack={() => setCurrentPage('dashboard')} />;
        return <PublicDashboard user={user} setPage={setCurrentPage} triggerAction={triggerAction} />;
    }

    if (currentPage === 'payroll-intelligence') return <PayrollIntelligenceDashboard user={user} triggerAction={triggerAction} />;
    if (currentPage === 'audit-investigation') return <AuditInvestigationDashboard user={user} triggerAction={triggerAction} />;
    if (currentPage === 'eagle-eye') return <AuditInvestigationDashboard user={user} initialTab="SIGNALS" triggerAction={triggerAction} />;

    if (user.role === UserRole.DESK_OFFICER) {
        if (currentPage === 'retirement-management') return <RetirementManagementDashboard user={user} />;
        if (currentPage === 'attendance-control') return <AttendanceDashboard user={user} />;
        return <DeskOfficerDashboard user={user} initialTab={currentPage === 'dashboard' ? 'INBOX' : currentPage.toUpperCase()} />;
    }
    if (user.role === UserRole.DIRECTOR || user.role === UserRole.HEAD_OF_DEPARTMENT) return <DirectorDashboard user={user} currentTab={currentPage} triggerAction={triggerAction} />;
    if (user.role === UserRole.PER_SEC) return <PermanentSecretaryDashboard user={user} currentTab={currentPage} triggerAction={triggerAction} />;
    if (user.role === UserRole.COMMISSIONER) return <CommissionerDashboard user={user} currentTab={currentPage} triggerAction={triggerAction} />;
    if (user.role === UserRole.MINISTRY_ADMIN) return <MinistryAdminDashboard user={user} currentTab={currentPage} onNavigateToPublic={() => setForcePublicView(true)} />;
    if (user.role === UserRole.AGENCY_ADMIN) return <AgencyAdminDashboard user={user} onNavigateToPublic={() => setForcePublicView(true)} />;
    if (user.role === UserRole.STAFF_OFFICER) {
        if (currentPage === 'retirement-management') return <RetirementManagementDashboard user={user} />;
        if (currentPage === 'attendance-control') return <AttendanceDashboard user={user} />;
        if (currentPage === 'hr-ops') return <HROperations user={user} />;
        if (currentPage === 'work-areas') return <WorkAreaManagement />;
        if (currentPage === 'eagle-eye') return <StaffOfficerDashboard user={user} initialTab="EAGLE_EYE" />;
        return <StaffOfficerDashboard user={user} initialTab={currentPage === 'dashboard' ? 'DASHBOARD' : (currentPage.toUpperCase() as any)} />;
    }
    if (user.role === UserRole.VERIFICATION_OFFICER || user.role === UserRole.INTERNAL_AUDITOR) return <VerificationDashboard user={user} />;
    
    if (user.role === UserRole.FINANCE_AUDITOR || user.role === UserRole.PAYROLL_INTEL_OFFICER || user.role === UserRole.ACCOUNTANT_GENERAL) {
        if (currentPage === 'reports') return <IntelligenceReports />;
        return <FinancePayrollDashboard user={user} />;
    }

    if (user.role === UserRole.ATTENDANCE_OFFICER) return <AttendanceDashboard user={user} />;
    if (user.role === UserRole.GOVERNOR || user.role === UserRole.DEPUTY_GOVERNOR || user.role === UserRole.HEAD_OF_SERVICE) {
        if (currentPage === 'dashboard' || currentPage === 'analytics') return <ExecutiveDashboard triggerAction={triggerAction} />;
        if (currentPage === 'intelligence') return <IntelligenceReports />;
    }
    if (user.role === UserRole.ADMIN) return <AdminDashboard />;
    
    return <div className="flex flex-col items-center justify-center h-64 text-slate-400 font-bold uppercase tracking-widest">Access Protocol Pending</div>;
  };

  // Navigation Logic
  const handleGoBack = () => {
    if (forcePublicView) setForcePublicView(false);
    else setCurrentPage('dashboard');
  };

  return (
    <div className="flex min-h-screen bg-slate-200 dark:bg-slate-950 transition-colors duration-300 relative text-slate-900 dark:text-slate-100">
      {/* Background radial gradient to enhance depth and improve text legibility */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(15,23,42,0.05)_100%)] dark:bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.3)_100%)] z-0"></div>

      {settings.watermarkUrl && (
          <div className="fixed inset-0 z-[5] flex items-center justify-center pointer-events-none transition-opacity duration-1000 overflow-hidden">
              <img src={settings.watermarkUrl} alt="" className="w-[60%] max-w-5xl object-contain filter grayscale opacity-[0.4] dark:opacity-[0.5] select-none rotate-0 pointer-events-none" />
          </div>
      )}

      <Sidebar user={user} onLogout={handleLogout} currentPage={currentPage} setPage={setCurrentPage} logoUrl={settings.logoUrl} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="flex-1 ml-64 p-8 relative z-10">
        <header className="flex justify-between items-center mb-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-6">
                {(currentPage !== 'dashboard' || forcePublicView) && (
                    <button 
                        onClick={handleGoBack}
                        className="flex items-center gap-2 p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-emerald-500 hover:text-white transition-all shadow-sm group active:scale-95"
                        title="Return to Base Dashboard"
                    >
                        <ChevronLeft className="h-5 w-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest hidden lg:block">Dashboard</span>
                    </button>
                )}
                <div className="flex items-center gap-2">
                    <div>
                        <div className="flex items-center gap-2">
                             <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
                                {forcePublicView ? 'TRANSPARENCY HUB' : `${user.role.replace(/_/g, ' ')} PANEL`}
                            </h1>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <p className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">NIGER STATE GOVT</p>
                            {currentPage !== 'dashboard' && (
                                <div className="flex items-center gap-2">
                                    <ChevronRight className="h-2.5 w-2.5 text-slate-300" />
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest truncate max-w-[150px]">{currentPage.replace(/-/g, ' ')}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <button onClick={() => setIsSearchOpen(true)} className="hidden lg:flex items-center gap-3 px-4 py-2 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 min-w-[200px] shadow-inner"><Search className="h-4 w-4" /><span className="text-xs font-bold">Quick Index...</span></button>
            </div>
            <div className="flex items-center gap-4">
               <div className="text-right hidden md:block">
                   <p className="text-sm font-black text-slate-900 dark:text-white">{user.fullName}</p>
                   <div className="flex items-center justify-end gap-1.5 mt-0.5">
                       {user.identityStatus === 'VERIFIED' ? <ShieldCheck className="h-3 w-3 text-emerald-500" /> : <AlertCircle className="h-3 w-3 text-amber-500" />}
                       <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">{user.identityStatus === 'VERIFIED' ? 'Verified Personnel' : 'Pending Enrollment'}</p>
                   </div>
               </div>
               <button onClick={() => setCurrentPage('profile')} className="h-12 w-12 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl flex items-center justify-center font-black border border-slate-200 dark:border-slate-700 shadow-inner hover:border-emerald-500 transition-colors">{user.fullName.substring(0, 1)}</button>
            </div>
        </header>

        {React.cloneElement(renderContent() as React.ReactElement, { triggerAction })}
      </main>

      {isSearchOpen && <CommandPalette onClose={() => setIsSearchOpen(false)} />}
      {modalConfig?.isOpen && <GlobalActionModal config={modalConfig} user={user} onClose={() => setModalConfig(null)} />}

      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
          <button onClick={() => setCurrentPage('dashboard')} className="flex items-center justify-center bg-emerald-600 text-white h-12 w-12 rounded-2xl shadow-2xl hover:scale-110 transition-all border border-emerald-500 lg:hidden">
              <Home className="h-6 w-6" />
          </button>
          <button onClick={handleUndo} className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-full shadow-2xl hover:scale-105 transition-all border border-slate-800">
              <RotateCcw className="h-4 w-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">Rollback</span>
          </button>
      </div>
    </div>
  );
};

const GlobalActionModal = ({ config, user, onClose }: { config: any, user: User, onClose: () => void }) => {
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => { const timer = setTimeout(() => setIsLoading(false), 1200); return () => clearTimeout(timer); }, []);

    if (isLoading) return (
        <div className="fixed inset-0 z-[200] bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="p-20 flex flex-col items-center justify-center space-y-4 bg-white dark:bg-slate-900 rounded-[3rem]">
                <Loader2 className="h-12 w-12 text-emerald-500 animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Secure Protocol Active...</p>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 z-[200] bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] shadow-2xl w-full max-w-4xl overflow-hidden border border-slate-100 dark:border-slate-800">
                <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/20">
                    <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Official System Action</span>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><X className="h-6 w-6 text-slate-400" /></button>
                </div>
                <div className="p-12 text-center space-y-8">
                    <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-[3rem] inline-block shadow-inner"><ShieldCheck className="h-16 w-16 text-emerald-500" /></div>
                    <div>
                        <h4 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{config.title}</h4>
                        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-4 leading-relaxed font-medium">Verification of credentials required for: <strong>{user.fullName}</strong>. Audit logs will capture this session.</p>
                    </div>
                    <div className="flex gap-4 max-w-md mx-auto">
                        <button onClick={onClose} className="flex-1 py-5 bg-slate-100 dark:bg-slate-800 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-400">Abort</button>
                        <button onClick={() => { alert('Transaction authorized.'); onClose(); }} className="flex-1 py-5 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">Sign Action</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CommandPalette = ({ onClose }: any) => {
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => { inputRef.current?.focus(); }, []);
    return (
        <div className="fixed inset-0 z-[300] bg-slate-950/60 backdrop-blur-md flex items-start justify-center pt-24 p-4 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-6">
                    <Search className="h-8 w-8 text-emerald-500" />
                    <input ref={inputRef} className="bg-transparent flex-1 text-2xl font-black text-slate-900 dark:text-white outline-none placeholder:text-slate-200" placeholder="Search Master Registry..." value={query} onChange={(e) => setQuery(e.target.value)} />
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X className="h-6 w-6 text-slate-400" /></button>
                </div>
                <div className="p-20 text-center text-slate-300 font-black uppercase tracking-[0.4em] italic">Scanning State Index...</div>
            </div>
        </div>
    );
};

export default App;
