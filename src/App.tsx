import React, { useState, useEffect } from "react";
import { UserProfile, BioLink, PlatformType, ThemeType } from "./types";
import ProfileEditor from "./components/ProfileEditor";
import LinkEditor from "./components/LinkEditor";
import ThemeSelector from "./components/ThemeSelector";
import ExportPanel from "./components/ExportPanel";

import { 
  motion, 
  AnimatePresence 
} from "motion/react";

import {
  Youtube,
  Facebook,
  Github,
  Instagram,
  Twitter,
  Linkedin,
  Tv,
  Music,
  Globe,
  Compass,
  Link2,
  User,
  Hash,
  Palette,
  Eye,
  RotateCcw,
  Sparkles,
  Smartphone,
  Laptop,
  Check,
  Copy,
  ExternalLink,
  Heart,
  Wifi,
  Battery,
  Layers,
  ChevronRight,
  Code,
  X,
  ArrowLeft,
  Send,
  Save,
  RefreshCw
} from "lucide-react";

const TiktokIcon = ({ size = 14, className, ...props }: { size?: number; className?: string; [key: string]: any }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

// Platform colors & logo finder
const PLATFORM_ICONS: Record<PlatformType, React.ComponentType<any>> = {
  youtube: Youtube,
  facebook: Facebook,
  github: Github,
  instagram: Instagram,
  twitter: Twitter,
  linkedin: Linkedin,
  tiktok: TiktokIcon,
  twitch: Tv,
  spotify: Music,
  telegram: Send,
  website: Globe,
  custom: Link2,
};

// Initial state containing the pristine user template
const DEFAULT_PROFILE: UserProfile = {
  name: "Celaine's ASMR",
  headline: "Cozy Triggers & Sleep Therapy 😴✨",
  bio: "Creating a safe space for deep relaxation, warm tingles, and sleep assistance every single week.",
  avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  status: "active",
  fontFamily: "space",
  theme: "celaine-lavender",
  borderStyle: "pill",
  accentColor: "rgb(236, 72, 153)",
  glassLevel: "medium",
  links: [
    {
      id: "celaine_yt",
      title: "My Full YouTube Channel",
      url: "https://youtube.com/c/celainesasmr6024",
      platform: "youtube",
      clicks: 2542,
      enabled: true,
    },
    {
      id: "celaine_spotify",
      title: "Listen to my ASMR on Spotify",
      url: "https://open.spotify.com",
      platform: "spotify",
      clicks: 1410,
      enabled: true,
    },
    {
      id: "celaine_tiktok",
      title: "ASMR Shorts & Clips on TikTok",
      url: "https://tiktok.com/@celainesasmr",
      platform: "tiktok",
      clicks: 1890,
      enabled: true,
    },
    {
      id: "celaine_tiktok_2",
      title: "My TikTok Vlog & Behind the Scenes",
      url: "https://tiktok.com/@celainesasmrvlogs",
      platform: "tiktok",
      clicks: 941,
      enabled: true,
    },
    {
      id: "celaine_ig",
      title: "Daily Lifestyle Updates (Instagram)",
      url: "https://instagram.com/celainesasmr",
      platform: "instagram",
      clicks: 742,
      enabled: true,
    },
    {
      id: "celaine_fb",
      title: "Follow my Facebook Page",
      url: "https://facebook.com/celainesasmr",
      platform: "facebook",
      clicks: 812,
      enabled: true,
    },
    {
      id: "celaine_twitch",
      title: "Watch me Stream Live on Twitch",
      url: "https://twitch.tv/celainesasmr",
      platform: "twitch",
      clicks: 654,
      enabled: true,
    },
    {
      id: "celaine_telegram",
      title: "Join my Telegram Channel",
      url: "https://t.me/celainesasmr",
      platform: "telegram",
      clicks: 981,
      enabled: true,
    }
  ],
  poweredByText: "Celaine's ASMR © 2026",
};

interface FloatingClickValue {
  id: number;
  x: number;
  y: number;
  text: string;
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("bio_links_profile_config");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  const [activeTab, setActiveTab] = useState<"profile" | "links" | "theme" | "export">("profile");
  const [viewMode, setViewMode] = useState<"split" | "fullscreen">("fullscreen");
  const [clickFlashes, setClickFlashes] = useState<FloatingClickValue[]>([]);
  const [shareCopied, setShareCopied] = useState(false);
  const [fullscreenSidebarOpen, setFullscreenSidebarOpen] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccessfully, setSavedSuccessfully] = useState(false);

  const handleSaveProfile = () => {
    setIsSaving(true);
    setSavedSuccessfully(false);
    localStorage.setItem("bio_links_profile_config", JSON.stringify(profile));
    setTimeout(() => {
      setIsSaving(false);
      setSavedSuccessfully(true);
      setTimeout(() => {
        setSavedSuccessfully(false);
      }, 2500);
    }, 600);
  };

  // Verification Login States
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("workspace_is_logged_in") === "true";
  });
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [loginNumber, setLoginNumber] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleSidebarToggle = () => {
    if (fullscreenSidebarOpen) {
      setFullscreenSidebarOpen(false);
    } else {
      if (isLoggedIn) {
        setFullscreenSidebarOpen(true);
      } else {
        setLoginNumber("");
        setLoginPassword("");
        setLoginError("");
        setShowLoginModal(true);
      }
    }
  };

  // Auto-sync with local storage
  useEffect(() => {
    localStorage.setItem("bio_links_profile_config", JSON.stringify(profile));
  }, [profile]);

  // Auto-migrate old default_gh to telegram and append Facebook Page link if missing
  useEffect(() => {
    setProfile((prev) => {
      let updatedLinks = [...prev.links];
      let changed = false;

      // 1. Rename github to telegram
      const hasGithub = updatedLinks.some(l => l.platform === "github" || l.id === "default_gh");
      if (hasGithub) {
        updatedLinks = updatedLinks.map((link) => {
          if (link.platform === "github" || link.id === "default_gh") {
            return {
              ...link,
              id: "telegram_link",
              title: "Join my Telegram Channel",
              url: "https://t.me/celainesasmr",
              platform: "telegram",
            };
          }
          return link;
        });
        changed = true;
      }

      // 2. Add Facebook page if not present
      const hasFacebook = updatedLinks.some(l => l.platform === "facebook" || l.id === "celaine_fb");
      if (!hasFacebook) {
        updatedLinks.push({
          id: "celaine_fb",
          title: "Follow my Facebook Page",
          url: "https://facebook.com/celainesasmr",
          platform: "facebook",
          clicks: 341,
          enabled: true,
        });
        changed = true;
      }

      // 3. Add explicit "Facebook Page" named link as requested (bringing total from 4 to 5)
      const hasExactFacebookPage = updatedLinks.some(l => l.title === "Facebook Page");
      if (!hasExactFacebookPage) {
        updatedLinks.push({
          id: "facebook_page_explicit",
          title: "Facebook Page",
          url: "https://facebook.com/celainesasmr",
          platform: "facebook",
          clicks: 531,
          enabled: true,
        });
        changed = true;
      }

      // 3b. Add a second TikTok link if missing
      const hasSecondTiktok = updatedLinks.some(l => l.id === "celaine_tiktok_2");
      if (!hasSecondTiktok) {
        updatedLinks.push({
          id: "celaine_tiktok_2",
          title: "My TikTok Vlog & Behind the Scenes",
          url: "https://tiktok.com/@celainesasmrvlogs",
          platform: "tiktok",
          clicks: 941,
          enabled: true,
        });
        changed = true;
      }

      // 4. Ensure at least 5 links are enabled if the user has enough links
      const enabledCount = updatedLinks.filter(l => l.enabled).length;
      if (enabledCount < 5) {
        let enabledNew = 0;
        updatedLinks = updatedLinks.map((link) => {
          if (!link.enabled && enabledCount + enabledNew < 5) {
            enabledNew++;
            return { ...link, enabled: true };
          }
          return link;
        });
        if (enabledNew > 0) changed = true;
      }

      if (changed) {
        return {
          ...prev,
          links: updatedLinks,
        };
      }
      return prev;
    });
  }, []);

  // Esc key to exit fullscreen preview mode or close fullscreen editor
  useEffect(() => {
    if (viewMode === "fullscreen") {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          if (fullscreenSidebarOpen) {
            setFullscreenSidebarOpen(false);
          } else {
            setViewMode("split");
          }
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [viewMode, fullscreenSidebarOpen]);

  // Handle click simulator inside the preview
  const handleLinkClickSimulation = (e: React.MouseEvent<HTMLAnchorElement>, linkId: string, url: string) => {
    // If we're inside the split view mode, act as high fidelity simulator to keep user inside the builder
    if (viewMode === "split") {
      e.preventDefault();
      // Increment state clicks
      setProfile((prev) => ({
        ...prev,
        links: prev.links.map((link) => 
          link.id === linkId ? { ...link, clicks: link.clicks + 1 } : link
        ),
      }));

      // Render amazing floating click balloon feedback
      const rect = e.currentTarget.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      const newFlash: FloatingClickValue = {
        id: Date.now() + Math.random(),
        x: localX,
        y: localY - 20,
        text: "+1 Simulated Click!",
      };

      setClickFlashes((prev) => [...prev, newFlash]);
      setTimeout(() => {
        setClickFlashes((prev) => prev.filter((flash) => flash.id !== newFlash.id));
      }, 1000);
    } else {
      // In fullscreen public view, actually increment the statistics nicely and navigate
      setProfile((prev) => ({
        ...prev,
        links: prev.links.map((link) => 
          link.id === linkId ? { ...link, clicks: link.clicks + 1 } : link
        ),
      }));
      // Enforce direct navigation fallback to guarantee redirection works in sandboxed iframes
      const safeUrl = url || "";
      const formattedUrl = safeUrl.startsWith("http") ? safeUrl : `https://${safeUrl}`;
      try {
        const openedWin = window.open(formattedUrl, "_blank");
        if (!openedWin) {
          window.location.href = formattedUrl;
        }
      } catch (err) {
        window.location.href = formattedUrl;
      }
    }
  };

  const handleReset = () => {
    if (window.confirm("Restore template back to default setup? All edits will be reset.")) {
      setProfile(DEFAULT_PROFILE);
    }
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  // Profile styling triggers
  const getPageBgClass = (theme: ThemeType): string => {
    switch (theme) {
      case "cosmic":
        return "theme-animated-cosmic text-gray-200";
      case "aurora":
        return "theme-animated-aurora text-gray-200";
      case "sunset":
        return "theme-animated-sunset text-gray-200";
      case "cyber":
        return "theme-animated-cyber text-gray-200";
      case "minimal-dark":
        return "bg-zinc-950 text-zinc-100";
      case "minimal-light":
        return "bg-gray-50 text-slate-800";
      case "light-gradient":
        return "theme-animated-light-gradient text-slate-800";
      case "celaine-lavender":
        return "theme-animated-celaine text-slate-800";
      default:
        return "theme-animated-cosmic text-gray-200";
    }
  };

  const getCardGlassClass = (level: "none" | "low" | "medium" | "high", isLightTheme: boolean): string => {
    if (level === "none") {
      return isLightTheme 
        ? "bg-white border border-slate-205 shadow-xl text-slate-900" 
        : "bg-slate-900 border border-slate-800 shadow-xl text-gray-100";
    }
    if (level === "low") {
      return isLightTheme
        ? "bg-white/45 backdrop-blur-xs border border-white/30 shadow-xl text-slate-900"
        : "bg-white/2 backdrop-blur-xs border border-white/5 shadow-xl text-gray-200";
    }
    if (level === "medium") {
      return isLightTheme
        ? "bg-white/70 backdrop-blur-md border border-white/40 shadow-2xl text-slate-900"
        : "bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl text-gray-200";
    }
    // High
    return isLightTheme
      ? "bg-white/85 backdrop-blur-xl border border-white/60 shadow-2xl text-slate-900"
      : "bg-white/12 backdrop-blur-xl border border-white/20 shadow-2xl text-gray-200";
  };

  const getFontFamilyClass = (family: string): string => {
    switch (family) {
      case "sans":
        return "font-sans";
      case "space":
        return "font-space";
      case "serif":
        return "font-serif";
      case "mono":
        return "font-mono";
      default:
        return "font-sans";
    }
  };

  const getLinkBorderRadiusClass = (style: string): string => {
    switch (style) {
      case "pill":
        return "rounded-full";
      case "rounded":
        return "rounded-2xl";
      case "sharp":
        return "rounded-none";
      default:
        return "rounded-2xl";
    }
  };

  // Highlight colors on button hover depending on theme styles
  const getButtonClass = (linkPlatform: PlatformType, isLightTheme: boolean, accentColor: string): string => {
    const isOutline = profile.borderStyle === "outline";
    const radius = getLinkBorderRadiusClass(profile.borderStyle);

    if (isOutline) {
      return `w-full flex items-center justify-between px-6 py-4 bg-transparent border ${
        isLightTheme 
          ? "border-slate-300 hover:bg-slate-100/50 hover:border-slate-500 text-slate-800" 
          : "border-white/15 hover:bg-white/5 hover:border-white/30 text-white"
      } ${radius} transition-all duration-300 transform hover:-translate-y-0.5 group relative`;
    }

    const defaultBg = isLightTheme ? "bg-slate-150/80 border-slate-200/40" : "bg-white/10 border-white/10";
    const baseClass = `w-full flex items-center justify-between px-6 py-4 ${defaultBg} border ${radius} transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md group relative`;

    // Map platforms to nice color-coded frames if standard hover
    let hoverColors = "hover:bg-indigo-600/30 hover:border-indigo-500/50";
    if (linkPlatform === "youtube") hoverColors = "hover:bg-red-650/30 hover:border-red-500/50";
    else if (linkPlatform === "facebook") hoverColors = "hover:bg-blue-650/30 hover:border-blue-500/50";
    else if (linkPlatform === "github") hoverColors = "hover:bg-slate-700/55 hover:border-slate-550/50";
    else if (linkPlatform === "instagram") hoverColors = "hover:bg-pink-650/30 hover:border-pink-500/50";
    else if (linkPlatform === "twitter") hoverColors = "hover:bg-sky-500/25 hover:border-sky-400/50";
    else if (linkPlatform === "linkedin") hoverColors = "hover:bg-indigo-650/30 hover:border-indigo-500/50";
    else if (linkPlatform === "tiktok") hoverColors = "hover:bg-cyan-500/25 hover:border-cyan-400/50";
    else if (linkPlatform === "twitch") hoverColors = "hover:bg-violet-650/35 hover:border-violet-500/50";
    else if (linkPlatform === "spotify") hoverColors = "hover:bg-green-650/30 hover:border-green-500/50";
    else if (linkPlatform === "telegram") hoverColors = "hover:bg-sky-500/25 hover:border-sky-400/50";

    return `${baseClass} ${hoverColors}`;
  };

  const isLightTheme = profile.theme === "minimal-light" || profile.theme === "light-gradient" || profile.theme === "celaine-lavender";

  // Pulse status dot
  const getStatusDotColor = (status: string): string => {
    switch (status) {
      case "active": return "bg-green-500";
      case "away": return "bg-amber-500";
      case "busy": return "bg-rose-500";
      case "offline": return "bg-slate-400";
      default: return "bg-transparent";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col overflow-hidden" id="bio-links-app-root">
      {/* Dynamic Fonts Import inject */}

      {/* Main Core View Area */}
      <div className="flex-1 min-h-0 relative flex" id="builder-main-view-container">
        
        {/* VIEW MODE 1: SPLIT EDITOR + REALTIME INTERACTIVE PREVIEW */}
        {viewMode === "split" ? (
          <div className="w-full flex h-full" id="split-layout-grid">
            
            {/* Left Column: Tabbed Control Sandbox Editor Panel */}
            <div className="w-full lg:w-[480px] xl:w-[500px] bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 min-h-0 h-full z-10">
              
              {/* Sandbox Tabs Navigator */}
              <div className="flex border-b border-slate-850 bg-slate-900 px-3 pt-2" id="sandbox-tabs-nav">
                {[
                  { id: "profile", label: "Profile", icon: User },
                  { id: "links", label: "Links", icon: Hash },
                  { id: "theme", label: "Theme", icon: Palette },
                  { id: "export", label: "Export HTML", icon: Code },
                ].map((tab) => {
                  const IconComp = tab.icon;
                  const isCurrent = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      id={`editor-tab-${tab.id}`}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 flex flex-col items-center gap-1.5 py-3 border-b-2 font-medium text-xs transition-colors cursor-pointer ${
                        isCurrent
                          ? "border-indigo-500 text-white bg-slate-850/30"
                          : "border-transparent text-slate-450 hover:text-slate-200 hover:bg-slate-850/10"
                      }`}
                    >
                      <IconComp size={15} className={isCurrent ? "text-indigo-400" : "text-slate-450"} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Scrollable Form Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar" id="editor-forms-viewport">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.18 }}
                  >
                    {activeTab === "profile" && (
                      <ProfileEditor 
                        profile={profile} 
                        onChange={(updates) => setProfile(prev => ({ ...prev, ...updates }))} 
                      />
                    )}
                    {activeTab === "links" && (
                      <LinkEditor 
                        links={profile.links} 
                        onChange={(links) => setProfile(prev => ({ ...prev, links }))} 
                      />
                    )}
                    {activeTab === "theme" && (
                      <ThemeSelector 
                        profile={profile} 
                        onChange={(updates) => setProfile(prev => ({ ...prev, ...updates }))} 
                      />
                    )}
                    {activeTab === "export" && (
                      <ExportPanel profile={profile} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Sidebar craft footnote */}
              <div className="p-4 border-t border-slate-850 bg-slate-900/60 flex items-center justify-between text-[11px] text-slate-500 text-center shrink-0">
                <span className="font-mono text-slate-550">Configuration Saved Local</span>
                <span className="flex items-center gap-1">
                  Made with <Heart size={10} className="text-indigo-500 fill-indigo-500 animate-pulse" />
                </span>
              </div>
            </div>

            {/* Right Column: Dynamic iPhone Live interactive device container */}
            <div className="hidden lg:flex flex-1 bg-slate-950/70 items-center justify-center p-8 relative overflow-y-auto" id="simulator-viewport-column">
              
              {/* Soft futuristic mesh background shadows */}
              <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

              {/* iPhone device Mockup Frame wrap */}
              <div className="w-[340px] h-[680px] bg-slate-900/90 border-4 border-slate-800 rounded-[48px] shadow-2xl relative flex flex-col p-3 overflow-hidden ring-1 ring-slate-755/50">
                
                {/* Physical Notch / Dynamic Island */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-30 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-slate-900 rounded-full ml-auto mr-4" />
                </div>

                {/* Speaker mesh notch bar */}
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-1 bg-slate-800 rounded-full z-30" />

                {/* Fake iOS Top Status bar */}
                <div className="px-4 pt-1.5 pb-1 flex justify-between items-center text-[10px] font-semibold text-white/90 z-30 shrink-0 select-none">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <Wifi size={10} />
                    <span>5G</span>
                    <Battery size={11} className="text-white fill-white" />
                  </div>
                </div>

                {/* Interactive mobile viewport content body */}
                <div className={`flex-1 rounded-[38px] overflow-hidden relative flex flex-col ${getPageBgClass(profile.theme)}`}>
                  
                  {/* Scrollable body of bio link */}
                  <div className="absolute inset-0 overflow-y-auto p-5 pt-8 scrollbar relative flex flex-col justify-between">
                    
                    {/* Centered user links layout card */}
                    <div className="w-full flex flex-col items-center text-center mt-3 flex-1">
                      
                      {/* Avatar picture wrapping status dot */}
                      <div className="relative w-20 h-20 mb-3 group/avatar">
                        <img
                          src={profile.avatarUrl}
                          alt={profile.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-full border-2 border-indigo-500/20 shadow-md group-hover/avatar:scale-105 transition-transform"
                        />
                        {profile.status !== "hidden" && (
                          <span className={`absolute bottom-1.5 right-1.5 w-3.5 h-3.5 rounded-full border-2 ${isLightTheme ? "border-white" : "border-slate-900"} ${getStatusDotColor(profile.status)} ${profile.status !== "offline" ? "animate-pulse" : ""}`} />
                        )}
                      </div>

                      {/* Name, Headline & Biography quote */}
                      <div className={getFontFamilyClass(profile.fontFamily)}>
                        <h2 className={`text-lg font-bold tracking-tight ${isLightTheme ? "text-slate-900" : "text-white"}`}>
                          {profile.name}
                        </h2>
                        <span className={`text-[11px] font-medium block mt-0.5 ${isLightTheme ? "text-indigo-700/80" : "text-indigo-300"}`}>
                          {profile.headline}
                        </span>
                        {profile.bio && (
                          <p className={`text-[10px] mt-2 italic max-w-xs leading-relaxed px-4 ${isLightTheme ? "text-slate-550" : "text-slate-400"}`}>
                            "{profile.bio}"
                          </p>
                        )}
                      </div>

                      {/* Links Stack List container in preview */}
                      <div className="w-full mt-6 space-y-2.5 flex-1 relative" id="preview-links-stack">
                        {profile.links.filter(l => l.enabled).length === 0 ? (
                          <div className="py-8 justify-center flex flex-col items-center">
                            <span className="text-[10px] text-slate-500 italic block">Empty Link Tree</span>
                          </div>
                        ) : (
                          profile.links
                            .filter((link) => link.enabled)
                            .map((link) => {
                              const IconComponent = PLATFORM_ICONS[link.platform] || Link2;
                              return (
                                <a
                                  key={link.id}
                                  href={link.url}
                                  onClick={(e) => handleLinkClickSimulation(e, link.id, link.url)}
                                  className={getButtonClass(link.platform, isLightTheme, profile.accentColor)}
                                  id={`simulated-link-btn-${link.id}`}
                                >
                                  {/* Absolute position simulated click fly bubble */}
                                  <AnimatePresence>
                                    {clickFlashes.map((flash) => (
                                      <motion.span
                                        key={flash.id}
                                        initial={{ opacity: 1, scale: 0.8, y: flash.y }}
                                        animate={{ opacity: 0, scale: 1.2, y: flash.y - 40 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute bg-indigo-500 text-white font-semibold text-[9px] px-2 py-0.5 rounded-full shadow-lg z-50 pointer-events-none"
                                        style={{ left: flash.x }}
                                      >
                                        {flash.text}
                                      </motion.span>
                                    ))}
                                  </AnimatePresence>

                                  <div className="flex items-center gap-2">
                                    <div className={`p-1.5 rounded-lg ${isLightTheme ? "bg-slate-200/50 text-slate-800" : "bg-white/10 text-white"}`}>
                                      <IconComponent size={12} />
                                    </div>
                                    <span className="text-[11px] font-medium leading-none tracking-wide">
                                      {link.title}
                                    </span>
                                  </div>
                                  <ChevronRight size={11} className={`${isLightTheme ? "text-slate-400" : "text-white/40"} group-hover:translate-x-0.5 transition-transform`} />
                                </a>
                              );
                            })
                        )}
                      </div>

                      {/* Powered By footnote */}
                      <div className={`text-[8px] tracking-wider uppercase mt-8 pt-3 border-t w-full ${isLightTheme ? "border-slate-200 text-slate-450" : "border-white/5 text-slate-550"} select-none`}>
                        {profile.poweredByText || "Powered by MyBrand"}
                      </div>

                    </div>
                  </div>

                  {/* Simulator helpful hint banner overlay bottom */}
                  <div className="absolute bottom-1 bg-black/60 backdrop-blur-md left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full text-[8px] text-slate-350 select-none pointer-events-none border border-white/5 flex items-center gap-1">
                    <span>💡 Simulator: click link to test analytics</span>
                  </div>

                </div>

                {/* iPhone Home sweep indicator */}
                <div className="w-28 h-1 bg-white/30 rounded-full mx-auto mt-2 mb-0.5 shrink-0 z-30" />
              </div>

            </div>
          </div>
        ) : (
          
          /* VIEW MODE 2: FULL BIO LANDING PAGE MODE (PUBLIC PAGE VIEW) */
          <div className={`w-full min-h-full flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto relative ${getPageBgClass(profile.theme)}`} id="fullscreen-landing-page">
            
            {/* Glowing or ambient soft structures background */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Layout Flex Box to support the profile card side-by-side with its custom sidebar action button */}
            <div className="relative w-full max-w-md flex flex-col items-center justify-center gap-4">
              
              {/* Desktop Side Tab Button on the right of the card */}
              <button
                type="button"
                id="btn-close-fullscreen"
                onClick={handleSidebarToggle}
                className="hidden md:flex absolute left-full ml-3 top-1/2 -translate-y-1/2 p-2 py-4 bg-slate-900/95 hover:bg-slate-900 hover:border-indigo-500/55 text-slate-100 backdrop-blur-md rounded-xl border border-slate-755 transition-all duration-200 z-30 cursor-pointer flex-col items-center justify-center gap-2 group shadow-2xl active:scale-95 border-r-[3px] border-r-indigo-500 hover:-translate-y-[52%]"
                title="Toggle Creator Dashboard Panel (Esc)"
              >
                <Sparkles size={13} className={`${fullscreenSidebarOpen ? "text-amber-400 rotate-45" : "text-indigo-400 animate-pulse"} group-hover:scale-110 transition-transform`} />
                <span className="text-[8px] font-black tracking-widest uppercase [writing-mode:vertical-lr] select-none text-slate-300">
                  {fullscreenSidebarOpen ? "CLOSE EDITOR" : "OPEN EDITOR"}
                </span>
              </button>

              {/* Main content display card block */}
              <div 
                id="fullscreen-landing-card"
                className={`w-full p-8 rounded-3xl transition-all duration-300 relative ${getCardGlassClass(profile.glassLevel, isLightTheme)}`}
              >
                
                {/* Compact Sparkle shortcut directly inside top-right corner of card */}
                <button
                  type="button"
                  onClick={handleSidebarToggle}
                  className={`absolute top-4 right-4 p-2 rounded-full cursor-pointer transition-all duration-200 hover:scale-110 active:scale-90 ${
                    isLightTheme 
                      ? "hover:bg-indigo-50 text-slate-400 hover:text-indigo-650" 
                      : "hover:bg-white/10 text-slate-350 hover:text-indigo-400"
                  }`}
                  title="Toggle Live Sandbox Features"
                >
                  <Sparkles size={14} className="animate-pulse" />
                </button>
              
              {/* Profile layout and picture avatar */}
              <div className="relative w-28 h-28 mx-auto mb-4">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="rounded-full w-full h-full object-cover border-4 border-indigo-500/20 shadow-xl"
                />
                {profile.status !== "hidden" && (
                  <span className={`absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 ${isLightTheme ? "border-white" : "border-slate-900"} ${getStatusDotColor(profile.status)} ${profile.status !== "offline" ? "animate-pulse" : ""}`} />
                )}
              </div>

              {/* Bio block details with custom font */}
              <div className={`text-center ${getFontFamilyClass(profile.fontFamily)}`}>
                <h1 className={`text-2xl font-bold tracking-wide ${isLightTheme ? "text-slate-900" : "text-white"}`}>
                  {profile.name}
                </h1>
                <p className={`text-sm mt-1 font-semibold ${isLightTheme ? "text-indigo-700" : "text-indigo-300"}`}>
                  {profile.headline}
                </p>
                {profile.bio && (
                  <p className={`text-xs mt-2.5 italic px-4 leading-relaxed ${isLightTheme ? "text-slate-550" : "text-slate-400"}`}>
                    "{profile.bio}"
                  </p>
                )}
              </div>

              {/* Real Hyperlinks stack */}
              <div className="mt-8 space-y-4" id="fullscreen-links-list">
                {profile.links.filter(l => l.enabled).length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-500 italic block border border-dashed border-slate-700/20 rounded-2xl">
                    No active bio links configured.
                  </div>
                ) : (
                  profile.links
                    .filter((link) => link.enabled)
                    .map((link) => {
                      const IconComponent = PLATFORM_ICONS[link.platform] || Link2;
                      return (
                        <a
                          key={link.id}
                          href={(link.url || "").startsWith("http") ? link.url : `https://${link.url || ""}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => handleLinkClickSimulation(e, link.id, link.url)}
                          className={getButtonClass(link.platform, isLightTheme, profile.accentColor)}
                          id={`fullscreen-link-item-${link.id}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl ${isLightTheme ? "bg-slate-200/60 text-slate-800" : "bg-white/10 text-white"}`}>
                              <IconComponent size={14} />
                            </div>
                            <span className="font-semibold text-xs tracking-wide">
                              {link.title}
                            </span>
                          </div>
                          <span className={`${isLightTheme ? "text-slate-400" : "text-gray-400"} group-hover:text-indigo-400 block transition-colors`}>→</span>
                        </a>
                      );
                    })
                )}
              </div>

              {/* Powered By standard trademark footer */}
              <div className={`mt-10 pt-4 border-t text-[10px] tracking-widest text-center uppercase ${isLightTheme ? "border-slate-200 text-slate-400" : "border-white/5 text-gray-500"}`}>
                {profile.poweredByText || "Powered by MyBrand"}
              </div>

            </div>

            {/* Mobile-friendly Bottom Action trigger button (rendered right beneath the card layout) */}
            <button
              type="button"
              onClick={handleSidebarToggle}
              className="md:hidden w-full flex items-center justify-center gap-2 p-3.5 bg-slate-900/90 hover:bg-slate-950 text-indigo-400 hover:text-indigo-300 font-bold rounded-2xl shadow-xl transition-all active:scale-98 border border-slate-800 cursor-pointer text-xs"
              title="Open Live Builder Panel"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>{fullscreenSidebarOpen ? "Close Live Builder Drawers" : "Open Live Builder Board"}</span>
            </button>

          </div>

            {/* Sliding Drawer overlay container for Fullscreen Sandbox Control features */}
            <AnimatePresence>
              {fullscreenSidebarOpen && (
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 26, stiffness: 220 }}
                  className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-slate-900 border-l border-slate-850 z-40 flex flex-col shadow-2xl text-slate-100"
                >
                  {/* Sliding Panel Header bar */}
                  <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/40">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-650 rounded-lg text-white animate-pulse">
                        <Sparkles size={13} />
                      </div>
                      <span className="font-bold text-sm tracking-wide bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
                        Live Sandbox Editor
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Sign Out Button */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsLoggedIn(false);
                          localStorage.removeItem("workspace_is_logged_in");
                          setFullscreenSidebarOpen(false);
                        }}
                        className="px-2 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/25 rounded-lg text-[10px] font-bold cursor-pointer transition-all active:scale-95 whitespace-nowrap"
                        title="Sign Out of Editor"
                      >
                        Sign Out
                      </button>

                      {/* Close button Drawer */}
                      <button
                        type="button"
                        onClick={() => setFullscreenSidebarOpen(false)}
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl cursor-pointer transition-transform duration-100 active:scale-95"
                        aria-label="Close sidebar"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Sandbox Navigation Tabs directly copied from split panel */}
                  <div className="flex border-b border-slate-850 bg-slate-900 px-3 pt-2">
                    {[
                      { id: "profile", label: "Profile", icon: User },
                      { id: "links", label: "Links", icon: Hash },
                      { id: "theme", label: "Theme", icon: Palette },
                      { id: "export", label: "Export HTML", icon: Code },
                    ].map((tab) => {
                      const IconComp = tab.icon;
                      const isCurrent = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`flex-1 flex flex-col items-center gap-1.5 py-3 border-b-2 font-medium text-[11px] transition-colors cursor-pointer ${
                            isCurrent
                              ? "border-indigo-505 text-white bg-slate-850/30"
                              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-850/10"
                          }`}
                        >
                          <IconComp size={14} className={isCurrent ? "text-indigo-400" : "text-slate-400"} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Form Scroll Panel container inside sliding drawer */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar bg-slate-950/20">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.18 }}
                      >
                        {activeTab === "profile" && (
                          <ProfileEditor 
                            profile={profile} 
                            onChange={(updates) => setProfile(prev => ({ ...prev, ...updates }))} 
                          />
                        )}
                        {activeTab === "links" && (
                          <LinkEditor 
                            links={profile.links} 
                            onChange={(links) => setProfile(prev => ({ ...prev, links }))} 
                          />
                        )}
                        {activeTab === "theme" && (
                          <ThemeSelector 
                            profile={profile} 
                            onChange={(updates) => setProfile(prev => ({ ...prev, ...updates }))} 
                          />
                        )}
                        {activeTab === "export" && (
                          <ExportPanel profile={profile} />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Footnotes bar with functional Action buttons */}
                  <div className="p-4 border-t border-slate-850 bg-slate-900/60 flex items-center justify-between text-xs shrink-0">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-800 border border-slate-755 hover:border-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                      title="Reset all custom data back to pristine state"
                    >
                      <RotateCcw size={13} />
                      Reset Data
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveProfile}
                      disabled={isSaving}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all shadow-md shadow-indigo-950/20 active:scale-95 disabled:opacity-80 ${
                        savedSuccessfully 
                          ? "bg-emerald-600 hover:bg-emerald-555 text-white" 
                          : "bg-indigo-600 hover:bg-indigo-500 text-white"
                      }`}
                    >
                      {isSaving ? (
                        <RefreshCw size={13} className="animate-spin text-indigo-205" />
                      ) : savedSuccessfully ? (
                        <Check size={13} className="text-white animate-bounce" />
                      ) : (
                        <Save size={13} className="text-white" />
                      )}
                      <span>
                        {isSaving ? "Saving..." : savedSuccessfully ? "Saved successfully!" : "Save"}
                      </span>
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

            {/* Verification Login Modal overlay */}
            <AnimatePresence>
              {showLoginModal && (
                <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 15 }}
                    transition={{ type: "spring", damping: 25, stiffness: 350 }}
                    className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 w-full max-w-sm shadow-2xl relative text-left"
                  >
                    {/* Header with Sparkles logo */}
                    <div className="flex flex-col items-center text-center">
                      <div className="p-3 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-2xl mb-4">
                        <Sparkles size={24} className="animate-pulse text-indigo-400" />
                      </div>
                      <h2 className="text-lg font-bold tracking-tight text-white mb-1.5">
                        Creator Verification
                      </h2>
                      <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                        The Live Sandbox features are restricted. Enter the exclusive system credentials to unlock access.
                      </p>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (loginNumber === "0000000000" && loginPassword === "0000000000") {
                          setIsLoggedIn(true);
                          localStorage.setItem("workspace_is_logged_in", "true");
                          setShowLoginModal(false);
                          setFullscreenSidebarOpen(true);
                        } else {
                          setLoginError("Incorrect verification number or password!");
                        }
                      }}
                      className="mt-6 space-y-4 text-left"
                    >
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                          Verification Number
                        </label>
                        <input
                          type="text"
                          required
                          value={loginNumber}
                          onChange={(e) => {
                            setLoginNumber(e.target.value);
                            setLoginError("");
                          }}
                          placeholder="e.g. 0000000000"
                          className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-505 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                          Verification Password
                        </label>
                        <input
                          type="password"
                          required
                          value={loginPassword}
                          onChange={(e) => {
                            setLoginPassword(e.target.value);
                            setLoginError("");
                          }}
                          placeholder="••••••••••••"
                          className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-505 transition-colors"
                        />
                      </div>

                      {loginError && (
                        <p className="text-[11px] text-red-400 bg-red-950/20 border border-red-900/30 rounded-lg p-2.5 text-center leading-relaxed">
                          {loginError}
                        </p>
                      )}

                      <div className="pt-2 flex gap-3">
                        <button
                          type="button"
                          onClick={() => setShowLoginModal(false)}
                          className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-350 font-bold rounded-xl text-xs cursor-pointer transition-colors active:scale-97"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-2.5 bg-indigo-650 hover:bg-indigo-600 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-950/40 cursor-pointer transition-colors active:scale-97"
                        >
                          Verify & Enter
                        </button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </div>
        )}

      </div>
    </div>
  );
}
