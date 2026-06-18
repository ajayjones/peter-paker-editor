import { useState, useEffect } from 'react';
import { CustomizeSettings, ClientInquiry, ThemeColorway, FontStyle } from './types';
import StudioPanel from './components/StudioPanel';
import PortfolioView from './components/PortfolioView';
import { Sliders, Eye, Sparkles, Inbox } from 'lucide-react';

const INITIAL_LOCAL_STORAGE_KEY = 'portfolio-studio-settings-v1';
const INQUIRIES_LOCAL_STORAGE_KEY = 'portfolio-studio-inquiries-v1';

const DEFAULT_SETTINGS: CustomizeSettings = {
  specialization: 'UI_UX',
  targetAudience: 'STARTUPS',
  themeColorway: 'mint',
  fontStyle: 'modern',
  layoutDesign: 'GRID_BENTO',
  scrollType: 'SMOOTH',
  designerName: 'Alex Chen',
  designerTitle: 'Principal UI/UX Designer',
  experienceYears: 8,
  location: 'Helsinki, Finland',
  hourlyRate: 'Est: $95 - $140 / hr',
  email: 'alex@chen-design.studio',
  phone: '+358 10 248 1195',
  showPricing: true,
  showScheduler: true,
  isCompactMode: false,
};

const INITIAL_MOCK_INQUIRIES: ClientInquiry[] = [
  {
    id: 'mock-1',
    name: 'Sarah Lindqvist',
    email: 'sarah@quanta-platform.io',
    company: 'Quanta Cloud Sync',
    projectType: 'UI_UX',
    budget: '$5,000 - $10,000',
    message: 'Hey Alex, we saw your bento portfolio. We need an expert to build high-density layout grids and a centralized Figma design system for our seed cloud workspace before Q4. Can we discuss terms soon?',
    timestamp: 'Just now',
    isRead: false
  },
  {
    id: 'mock-2',
    name: 'Nate Sterling',
    email: 'nate@crest-architects.com',
    company: 'Crest Architects',
    projectType: 'WEB_DESIGN',
    budget: '$3,000 - $5,000',
    message: 'Hi Alex, love the editorial aesthetics in your portfolio. We are rebranding our physical architecture firm and need a matching web portal layout. Delivery time is 3 weeks. Let\'s sync up!',
    timestamp: '3 hours ago',
    isRead: true
  }
];

export default function App() {
  // Toggle state to open/close Customizer panel on the same page
  const [isStudioOpen, setIsStudioOpen] = useState<boolean>(true);

  // Load the committed permanent theme settings to sync state sessions
  const [committedTheme, setCommittedTheme] = useState<{ colorway: ThemeColorway; fontStyle: FontStyle }>(() => {
    try {
      const saved = localStorage.getItem('portfolio-studio-committed-theme-v1');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return {
      colorway: DEFAULT_SETTINGS.themeColorway,
      fontStyle: DEFAULT_SETTINGS.fontStyle,
    };
  });

  // Load and manage custom settings
  const [settings, setSettings] = useState<CustomizeSettings>(() => {
    try {
      const saved = localStorage.getItem(INITIAL_LOCAL_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
      
      // Override with committed theme styling so the reload displays the last saved theme
      const savedTheme = localStorage.getItem('portfolio-studio-committed-theme-v1');
      if (savedTheme) {
        const theme = JSON.parse(savedTheme);
        parsed.themeColorway = theme.colorway;
        parsed.fontStyle = theme.fontStyle;
      } else {
        parsed.themeColorway = DEFAULT_SETTINGS.themeColorway;
        parsed.fontStyle = DEFAULT_SETTINGS.fontStyle;
      }
      return parsed;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Save changes to localStorage (ensure we store the committed theme version for profile consistency)
  useEffect(() => {
    const settingsToSave = {
      ...settings,
      themeColorway: committedTheme.colorway,
      fontStyle: committedTheme.fontStyle,
    };
    localStorage.setItem(INITIAL_LOCAL_STORAGE_KEY, JSON.stringify(settingsToSave));
  }, [settings, committedTheme]);

  // Load and manage client inquiries lists
  const [inquiries, setInquiries] = useState<ClientInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(INQUIRIES_LOCAL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_MOCK_INQUIRIES;
    } catch {
      return INITIAL_MOCK_INQUIRIES;
    }
  });

  // Save inquiries to localStorage
  useEffect(() => {
    localStorage.setItem(INQUIRIES_LOCAL_STORAGE_KEY, JSON.stringify(inquiries));
  }, [inquiries]);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  // Determine if active selections are transient preview drafts
  const isPreviewingTheme = settings.themeColorway !== committedTheme.colorway || settings.fontStyle !== committedTheme.fontStyle;

  // Handles permanent application of colorway and font draft settings
  const handleApplyTheme = () => {
    const newTheme = {
      colorway: settings.themeColorway,
      fontStyle: settings.fontStyle,
    };
    setCommittedTheme(newTheme);
    localStorage.setItem('portfolio-studio-committed-theme-v1', JSON.stringify(newTheme));
    triggerToast(`✨ Styling Applied! Permanent theme set to '${settings.themeColorway.toUpperCase()}' colorway with '${settings.fontStyle.toUpperCase()}' vibes.`);
    
    // Play upbeat success arpeggio using Web Audio API
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = context.currentTime;
      [261.63, 329.63, 392.00, 523.25].forEach((freq, idx) => { // C4 -> E4 -> G4 -> C5
        const osc = context.createOscillator();
        const gain = context.createGain();
        osc.connect(gain);
        gain.connect(context.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.06, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.3);
      });
    } catch (e) {}
  };

  // Discard transient draft and revert back to last applied committed theme style
  const handleRevertTheme = () => {
    setSettings(prev => ({
      ...prev,
      themeColorway: committedTheme.colorway,
      fontStyle: committedTheme.fontStyle,
    }));
    triggerToast(`↩️ Draft discarded. Reverted layout back to last applied active theme.`);

    // Play downward tone chord
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = context.currentTime;
      [392.00, 311.13, 261.63].forEach((freq, idx) => { // G4 -> Eb4 -> C4
        const osc = context.createOscillator();
        const gain = context.createGain();
        osc.connect(gain);
        gain.connect(context.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.05, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.4);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.4);
      });
    } catch (e) {}
  };

  // Submit contact form Inquiry handler
  const handleAddInquiry = (newInq: Omit<ClientInquiry, 'id' | 'timestamp' | 'isRead'>) => {
    const formattedDate = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', Today';
    const finalInquiry: ClientInquiry = {
      ...newInq,
      id: `inq-${Date.now()}`,
      timestamp: formattedDate,
      isRead: false
    };

    setInquiries(prev => [finalInquiry, ...prev]);
    triggerToast(`🎉 Business inquiry logged! Details saved to 'Leads Inbox' inside customizer.`);
    
    // Play subtle audio pop node dynamically using browser Web Audio API
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.connect(gain);
      gain.connect(context.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, context.currentTime); // C5 note
      osc.frequency.setValueAtTime(659.25, context.currentTime + 0.1); // E5 note
      gain.gain.setValueAtTime(0.08, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.35);
      osc.start();
      osc.stop(context.currentTime + 0.35);
    } catch (e) {
      // Audio autoplay bypass fallback
    }
  };

  // Inquiry message controls
  const handleMarkRead = (id: string) => {
    setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, isRead: true } : inq));
    triggerToast('Inquiry marked as read');
  };

  const handleDeleteInquiry = (id: string) => {
    setInquiries(prev => prev.filter(inq => inq.id !== id));
    triggerToast('Inquiry deleted successfully');
  };

  const handleClearAllInquiries = () => {
    setInquiries([]);
    triggerToast('Inbox cleared successfully');
  };

  // Badge notification count
  const unreadCount = inquiries.filter(i => !i.isRead).length;

  return (
    <div className="flex flex-col lg:flex-row h-screen w-screen overflow-hidden bg-neutral-950 font-sans" id="application-container-root">
      
      {/* Toast alert banner */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-teal-500 text-neutral-900 px-5 py-3 rounded-xl border border-teal-400 font-bold text-xs shadow-2xl animate-bounce flex items-center gap-2 max-w-[90vw] md:max-w-md text-left">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* DETAILED WORKSPACE VIEW (ONE INTEGRATED PAGE) */}
      <div className="flex flex-1 overflow-hidden relative w-full h-full">
        
        {/* Studio Panel (Docked on desktop / Sliding Overlay drawer on mobile) */}
        {isStudioOpen && (
          <>
            {/* Backdrop for mobile drawer overlay */}
            <div 
              className="lg:hidden fixed inset-0 bg-neutral-950/80 backdrop-blur-xs z-40 transition-opacity duration-300" 
              onClick={() => setIsStudioOpen(false)}
            />
            <div className="fixed lg:relative inset-y-0 left-0 w-[85vw] max-w-[380px] lg:w-[400px] h-full z-50 lg:z-20 shrink-0">
              <StudioPanel 
                settings={settings}
                onChangeSettings={setSettings}
                inquiries={inquiries}
                onMarkInquiryRead={handleMarkRead}
                onDeleteInquiry={handleDeleteInquiry}
                onClearAllInquiries={handleClearAllInquiries}
                committedTheme={committedTheme}
                onApplyTheme={handleApplyTheme}
                onRevertTheme={handleRevertTheme}
                onClose={() => setIsStudioOpen(false)}
              />
            </div>
          </>
        )}

        {/* Portfolio Live View (Main full-screen page content) */}
        <div className="flex-1 h-full overflow-hidden relative">
          <PortfolioView 
            settings={settings}
            onSubmitInquiry={handleAddInquiry}
            isPreviewingTheme={isPreviewingTheme}
            onApplyTheme={handleApplyTheme}
            onRevertTheme={handleRevertTheme}
          />

          {/* Persistent Floating Studio Trigger FAB when closed */}
          {!isStudioOpen && (
            <button
              onClick={() => setIsStudioOpen(true)}
              className="fixed bottom-6 right-6 z-45 bg-[#111111] hover:bg-[#222] text-white border border-teal-500/55 rounded-xl px-4 py-3 shadow-2xl flex items-center gap-2.5 transition-all scale-100 hover:scale-105 active:scale-95 duration-250 cursor-pointer text-left font-mono text-[11px] font-bold uppercase tracking-wider"
              id="reopen-studio-button"
            >
              <div className="relative">
                <Sliders className="w-4 h-4 text-teal-400 shrink-0" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-neutral-950 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </div>
              <span>⚙️ Open Workspace Studio</span>
            </button>
          )}
        </div>
      </div>

    </div>
  );
}
