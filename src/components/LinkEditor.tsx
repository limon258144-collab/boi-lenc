import React from "react";
import { BioLink, PlatformType } from "../types";
import { 
  Plus, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, 
  ExternalLink, BarChart2, Hash, RefreshCw, Link2, 
  Youtube, Facebook, Github, Instagram, Twitter, Linkedin, 
  Tv, Music, Radio, Globe, Compass, Send 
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

interface LinkEditorProps {
  links: BioLink[];
  onChange: (links: BioLink[]) => void;
}

const PLATFORMS_CONFIG = [
  { value: "youtube", label: "YouTube", icon: Youtube, color: "hover:bg-red-650/40" },
  { value: "facebook", label: "Facebook", icon: Facebook, color: "hover:bg-blue-650/40" },
  { value: "github", label: "GitHub", icon: Github, color: "hover:bg-slate-700/50" },
  { value: "instagram", label: "Instagram", icon: Instagram, color: "hover:bg-pink-650/40" },
  { value: "twitter", label: "Twitter / X", icon: Twitter, color: "hover:bg-sky-500/30" },
  { value: "linkedin", label: "LinkedIn", icon: Linkedin, color: "hover:bg-indigo-600/30" },
  { value: "tiktok", label: "TikTok", icon: TiktokIcon, color: "hover:bg-cyan-500/30" },
  { value: "twitch", label: "Twitch", icon: Tv, color: "hover:bg-violet-650/40" },
  { value: "spotify", label: "Spotify", icon: Music, color: "hover:bg-green-650/40" },
  { value: "telegram", label: "Telegram", icon: Send, color: "hover:bg-sky-500/30" },
  { value: "website", label: "Website", icon: Globe, color: "hover:bg-teal-650/40" },
  { value: "custom", label: "Custom Link", icon: Link2, color: "hover:bg-indigo-650/40" },
];

export const detectPlatform = (url: string): PlatformType => {
  const lower = url.toLowerCase();
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) return "youtube";
  if (lower.includes("facebook.com") || lower.includes("fb.me") || lower.includes("fb.com")) return "facebook";
  if (lower.includes("github.com")) return "github";
  if (lower.includes("instagram.com") || lower.includes("instagr.am")) return "instagram";
  if (lower.includes("twitter.com") || lower.includes("x.com")) return "twitter";
  if (lower.includes("linkedin.com")) return "linkedin";
  if (lower.includes("tiktok.com")) return "tiktok";
  if (lower.includes("twitch.tv") || lower.includes("twitch.com")) return "twitch";
  if (lower.includes("spotify.com") || lower.includes("spoti.fi")) return "spotify";
  if (lower.includes("t.me") || lower.includes("telegram.me") || lower.includes("telegram.org")) return "telegram";
  return "custom";
};

export default function LinkEditor({ links, onChange }: LinkEditorProps) {
  const handleAddLink = () => {
    const newLink: BioLink = {
      id: `link_${Date.now()}`,
      title: "New Link Title",
      url: "https://",
      platform: "custom",
      clicks: 0,
      enabled: true,
    };
    onChange([...links, newLink]);
  };

  const handleUpdateLink = (id: string, updates: Partial<BioLink>) => {
    const updated = links.map((link) => {
      if (link.id === id) {
        const nextLink = { ...link, ...updates };
        // Auto-detect platform if URL changed
        if (updates.url !== undefined) {
          nextLink.platform = detectPlatform(updates.url);
        }
        return nextLink;
      }
      return link;
    });
    onChange(updated);
  };

  const handleDeleteLink = (id: string) => {
    onChange(links.filter((link) => link.id !== id));
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const copied = [...links];
    const temp = copied[index];
    copied[index] = copied[index - 1];
    copied[index - 1] = temp;
    onChange(copied);
  };

  const handleMoveDown = (index: number) => {
    if (index === links.length - 1) return;
    const copied = [...links];
    const temp = copied[index];
    copied[index] = copied[index + 1];
    copied[index + 1] = temp;
    onChange(copied);
  };

  const handleResetAnalytics = (id: string) => {
    const updated = links.map((link) => {
      if (link.id === id) {
        return { ...link, clicks: 0 };
      }
      return link;
    });
    onChange(updated);
  };

  return (
    <div className="space-y-4" id="links-editor-component">
      {/* Header with quick creation bar */}
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Hash size={16} className="text-indigo-400" />
          Link Collections ({links.length})
        </h3>
        <button
          type="button"
          id="btn-add-new-link"
          onClick={handleAddLink}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-950/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <Plus size={14} /> Add New Link
        </button>
      </div>

      {links.length === 0 ? (
        <div className="text-center py-10 bg-slate-800/20 border border-dashed border-slate-700/60 rounded-2xl flex flex-col items-center justify-center p-6 space-y-3">
          <Globe size={32} className="text-slate-500 animate-pulse" />
          <p className="text-slate-450 text-sm">No links added yet.</p>
          <button
            type="button"
            id="btn-empty-add-link"
            onClick={handleAddLink}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold underline"
          >
            Create your first link →
          </button>
        </div>
      ) : (
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1" id="links-editor-list">
          {links.map((link, idx) => {
            const platformConfig = PLATFORMS_CONFIG.find(p => p.value === link.platform) || PLATFORMS_CONFIG[10];
            const PlatformIcon = platformConfig.icon;

            return (
              <div
                key={link.id}
                id={`link-card-editor-${link.id}`}
                className={`p-4 bg-slate-800/40 hover:bg-slate-800/60 border rounded-2xl transition-all space-y-3 ${
                  link.enabled 
                    ? "border-slate-700" 
                    : "border-slate-800/60 opacity-60"
                }`}
              >
                {/* Drag-alike and header controls */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-slate-700/50 rounded-lg text-indigo-300">
                      <PlatformIcon size={14} />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">
                      Link #{idx + 1} • <span className="capitalize text-indigo-400">{link.platform}</span>
                    </span>
                  </div>

                  {/* Ordering arrows + toggle + delete */}
                  <div className="flex items-center gap-1.5">
                    {/* Up Arrow */}
                    <button
                      type="button"
                      onClick={() => handleMoveUp(idx)}
                      disabled={idx === 0}
                      className="p-1 bg-slate-750 hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-slate-755 rounded-lg text-slate-300 transition-colors cursor-pointer"
                      title="Move Up"
                    >
                      <ArrowUp size={12} />
                    </button>
                    {/* Down Arrow */}
                    <button
                      type="button"
                      onClick={() => handleMoveDown(idx)}
                      disabled={idx === links.length - 1}
                      className="p-1 bg-slate-750 hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-slate-755 rounded-lg text-slate-300 transition-colors cursor-pointer"
                      title="Move Down"
                    >
                      <ArrowDown size={12} />
                    </button>
                    {/* Enabled toggle */}
                    <button
                      type="button"
                      onClick={() => handleUpdateLink(link.id, { enabled: !link.enabled })}
                      className={`p-1 rounded-lg transition-colors cursor-pointer ${
                        link.enabled 
                          ? "bg-emerald-950/35 hover:bg-emerald-900/45 text-emerald-400" 
                          : "bg-slate-750 hover:bg-slate-700 text-slate-450"
                      }`}
                      title={link.enabled ? "Disable Link" : "Enable Link"}
                    >
                      {link.enabled ? <Eye size={12} /> : <EyeOff size={12} />}
                    </button>
                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => handleDeleteLink(link.id)}
                      className="p-1 bg-rose-955/35 hover:bg-rose-900/40 rounded-lg text-rose-450 transition-colors cursor-pointer"
                      title="Delete Link"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                {/* Form fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-0.5">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={link.title}
                      onChange={(e) => handleUpdateLink(link.id, { title: e.target.value })}
                      placeholder="e.g. Visit Portfolio"
                      className="w-full px-3 py-1.5 bg-slate-850 border border-slate-750 rounded-xl text-white text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-0.5">
                      Destination URL
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={link.url}
                        onChange={(e) => handleUpdateLink(link.id, { url: e.target.value })}
                        placeholder="https://yourwebsite.com"
                        className="w-full pl-3 pr-7 py-1.5 bg-slate-850 border border-slate-750 rounded-xl text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                      />
                      <a
                        href={(link.url || "").startsWith("http") ? link.url : `https://${link.url || ""}`}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="absolute right-2 top-2 text-slate-500 hover:text-slate-350 cursor-pointer"
                        title="Open Link"
                      >
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Platform select dropdown & Click metrics */}
                <div className="flex justify-between items-center pt-2 border-t border-slate-700/30 text-[11px] text-slate-450">
                  <div className="flex items-center gap-1">
                    <span>Icon/Platform:</span>
                    <select
                      value={link.platform}
                      onChange={(e) => handleUpdateLink(link.id, { platform: e.target.value as PlatformType })}
                      className="bg-slate-850 border border-slate-750 rounded-lg text-slate-200 px-1 py-0.5 text-[10px] font-medium focus:outline-none"
                    >
                      {PLATFORMS_CONFIG.map((plat) => (
                        <option key={plat.value} value={plat.value}>
                          {plat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 bg-slate-850 px-2 py-0.5 rounded-lg text-[10px] font-semibold text-indigo-350">
                      <BarChart2 size={10} /> Clicks: {link.clicks}
                    </span>
                    {link.clicks > 0 && (
                      <button
                        type="button"
                        onClick={() => handleResetAnalytics(link.id)}
                        className="p-1 hover:bg-slate-750 rounded-md text-slate-450 hover:text-slate-200 cursor-pointer"
                        title="Reset Clicks"
                      >
                        <RefreshCw size={10} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
