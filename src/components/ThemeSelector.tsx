import React from "react";
import { UserProfile, ThemeType, BorderStyleType } from "../types";
import { Sparkles, Palette, Layers, Box, Eye } from "lucide-react";

interface ThemeSelectorProps {
  profile: UserProfile;
  onChange: (updates: Partial<UserProfile>) => void;
}

const PREMIUM_THEMES = [
  {
    id: "cosmic",
    label: "Cosmic Indigo",
    desc: "Bengali Gradient (Animated)",
    class: "theme-animated-cosmic border border-indigo-500/20 shadow-xl",
    isLight: false,
  },
  {
    id: "aurora",
    label: "Emerald Aurora",
    desc: "Northern Deep Lights",
    class: "theme-animated-aurora border border-emerald-500/10 shadow-xl",
    isLight: false,
  },
  {
    id: "sunset",
    label: "Crimson Sunset",
    desc: "Amber & Violet Dusk",
    class: "theme-animated-sunset border border-rose-500/10 shadow-xl",
    isLight: false,
  },
  {
    id: "cyber",
    label: "Neon Cyber",
    desc: "Retro Synthwave Glow",
    class: "theme-animated-cyber border border-purple-500/20 shadow-xl",
    isLight: false,
  },
  {
    id: "light-gradient",
    label: "Pastel Dream",
    desc: "Animated Cotton Cloud",
    class: "theme-animated-light-gradient border border-pink-300/40 shadow-md",
    isLight: true,
  },
  {
    id: "celaine-lavender",
    label: "Celaine Lavender Glow",
    desc: "ASMR Lilac & Orchid Cloud",
    class: "theme-animated-celaine border border-pink-200/50 shadow-md",
    isLight: true,
  },
  {
    id: "minimal-dark",
    label: "Obsidian Slate",
    desc: "Silent Pitch Carbon",
    class: "bg-zinc-950 border border-zinc-900 shadow-xl",
    isLight: false,
  },
  {
    id: "minimal-light",
    label: "Polar Winter",
    desc: "Clean Minimal White",
    class: "bg-gray-100 border border-gray-200 shadow-md",
    isLight: true,
  },
];

const ACCENT_COLORS = [
  { value: "rgb(99, 102, 241)", label: "Indigo", bgClass: "bg-indigo-500" },
  { value: "rgb(168, 85, 247)", label: "Purple", bgClass: "bg-purple-500" },
  { value: "rgb(236, 72, 153)", label: "Rose", bgClass: "bg-pink-500" },
  { value: "rgb(16, 185, 129)", label: "Emerald", bgClass: "bg-emerald-500" },
  { value: "rgb(14, 165, 233)", label: "Sky Blue", bgClass: "bg-sky-500" },
  { value: "rgb(245, 158, 11)", label: "Amber", bgClass: "bg-amber-500" },
  { value: "rgb(255, 255, 255)", label: "White / Slate", bgClass: "bg-slate-350 border border-slate-600" },
];

export default function ThemeSelector({ profile, onChange }: ThemeSelectorProps) {
  const handleThemeChange = (theme: ThemeType) => {
    onChange({ theme });
  };

  const handleBorderChange = (borderStyle: BorderStyleType) => {
    onChange({ borderStyle });
  };

  const handleGlassChange = (glassLevel: "none" | "low" | "medium" | "high") => {
    onChange({ glassLevel });
  };

  return (
    <div className="space-y-6" id="theme-selector-component">
      {/* Background theme layouts */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Sparkles size={16} className="text-indigo-400" />
          Page Background & Theme preset
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="theme-list-presets">
          {PREMIUM_THEMES.map((themeItem) => (
            <button
              key={themeItem.id}
              type="button"
              id={`theme-btn-${themeItem.id}`}
              onClick={() => handleThemeChange(themeItem.id as ThemeType)}
              className={`relative flex items-center gap-3 p-3 rounded-2xl border text-left transition-all overflow-hidden group cursor-pointer ${
                profile.theme === themeItem.id
                  ? "border-indigo-500 ring-2 ring-indigo-500/20 bg-slate-800/80 shadow-lg"
                  : "border-slate-800/90 bg-slate-800/30 hover:bg-slate-800/50 hover:border-slate-700"
              }`}
            >
              {/* Mini BG Thumbnail */}
              <div className={`w-12 h-12 rounded-xl shrink-0 ${themeItem.class}`} />
              
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-white tracking-wide truncate">
                  {themeItem.label}
                </span>
                <span className="block text-[10px] text-slate-450 truncate">
                  {themeItem.desc}
                </span>
              </div>

              {profile.theme === themeItem.id && (
                <div className="absolute top-2 right-2 bg-indigo-600 w-2.5 h-2.5 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Glassmorphism Levels */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Layers size={16} className="text-indigo-400" />
          Translucent Glass Density
        </h4>
        <div className="grid grid-cols-4 gap-2" id="glass-density-grid">
          {[
            { id: "none", label: "Opaque", desc: "Solid background" },
            { id: "low", label: "Subtle Glass", desc: "Low glass blur" },
            { id: "medium", label: "Balanced", desc: "Standard blur" },
            { id: "high", label: "Deep Glass", desc: "Heavy frosted blur" },
          ].map((level) => (
            <button
              key={level.id}
              type="button"
              id={`glass-level-${level.id}`}
              onClick={() => handleGlassChange(level.id as "none" | "low" | "medium" | "high")}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all cursor-pointer ${
                profile.glassLevel === level.id
                  ? "bg-indigo-600/20 border-indigo-500 text-white"
                  : "bg-slate-800/40 border-slate-755 hover:border-slate-600 text-slate-400"
              }`}
            >
              <span className="text-xs font-semibold">{level.label}</span>
              <span className="text-[8px] text-slate-500 mt-0.5 leading-tight">{level.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Button Accent Colors */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Palette size={16} className="text-indigo-400" />
          Button Hover Accent Colors
        </h4>
        <div className="flex flex-wrap gap-2.5 p-3 bg-slate-800/20 border border-slate-755 rounded-2xl" id="accent-colors-list">
          {ACCENT_COLORS.map((color) => (
            <button
              key={color.value}
              type="button"
              id={`accent-btn-${color.label.replace(/\s+/g, "").toLowerCase()}`}
              onClick={() => onChange({ accentColor: color.value })}
              className={`relative w-8 h-8 rounded-full cursor-pointer transition-transform hover:scale-110 active:scale-95 ${color.bgClass}`}
              title={color.label}
            >
              {profile.accentColor === color.value && (
                <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-slate-950 ring-2 ring-white" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Link button Border shape formats */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Box size={16} className="text-indigo-400" />
          Link Button Layout Preset
        </h4>
        <div className="grid grid-cols-4 gap-2" id="border-shapes-grid">
          {[
            { id: "pill", label: "Pill Shape", class: "rounded-full" },
            { id: "rounded", label: "Soft Curve", class: "rounded-xl" },
            { id: "sharp", label: "Sharp Square", class: "rounded-none" },
            { id: "outline", label: "Hollow Outline", class: "border border-slate-400 border-dashed rounded-xl" },
          ].map((styleItem) => (
            <button
              key={styleItem.id}
              type="button"
              id={`border-style-${styleItem.id}`}
              onClick={() => handleBorderChange(styleItem.id as BorderStyleType)}
              className={`flex flex-col items-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                profile.borderStyle === styleItem.id
                  ? "bg-indigo-900/30 border-indigo-500 text-white"
                  : "bg-slate-800/40 border-slate-755 hover:border-slate-600 text-slate-450 hover:text-slate-200"
              }`}
            >
              <div className={`w-10 h-4 bg-slate-700/60 border border-slate-550/40 mb-2 ${styleItem.class}`} />
              <span className="text-[10px] font-semibold">{styleItem.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
