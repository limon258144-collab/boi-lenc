import React, { useState, useRef } from "react";
import { UserProfile, StatusType, FontFamilyType } from "../types";
import { User, AlignLeft, ShieldCheck, Heart, Circle, Upload, Image as ImageIcon } from "lucide-react";

interface ProfileEditorProps {
  profile: UserProfile;
  onChange: (updates: Partial<UserProfile>) => void;
}

const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80", // Male default
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80", // Female tech
  "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=300&q=80", // Male professional
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80", // Female default
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80", // Male clean
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80", // Female creative
];

export default function ProfileEditor({ profile, onChange }: ProfileEditorProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === "string") {
        onChange({ avatarUrl: result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleStatusChange = (status: StatusType) => {
    onChange({ status });
  };

  const handleFontChange = (fontFamily: FontFamilyType) => {
    onChange({ fontFamily });
  };

  return (
    <div className="space-y-6" id="profile-editor-container">
      {/* Name and Tagline Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <User size={16} className="text-indigo-400" />
          Profile Details
        </h3>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Full Name
            </label>
            <input
              type="text"
              id="profile-name-input"
              value={profile.name}
              onChange={(e) => onChange({ name: e.target.value })}
              placeholder="e.g. Liam Dev"
              className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Job Title / Headline
            </label>
            <input
              type="text"
              id="profile-headline-input"
              value={profile.headline}
              onChange={(e) => onChange({ headline: e.target.value })}
              placeholder="e.g. Digital Architect & Writer"
              className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1 flex justify-between">
              <span>Bio Quote (Italic)</span>
              <span className="text-slate-500 text-[10px]">
                {profile.bio.length}/100
              </span>
            </label>
            <textarea
              id="profile-bio-input"
              value={profile.bio}
              onChange={(e) => onChange({ bio: e.target.value.slice(0, 100) })}
              placeholder="e.g. 'Building the future with code and creativity.'"
              rows={2}
              className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none"
            />
          </div>
        </div>
      </div>

      {/* Avatar Picker and Custom Image URL */}
      <div className="space-y-3">
        <label className="block text-xs font-medium text-slate-400">
          Profile Picture
        </label>
        
        {/* Presets Grid */}
        <div className="grid grid-cols-6 gap-2" id="avatar-presets-grid">
          {AVATAR_PRESETS.map((url, i) => (
            <button
              key={i}
              type="button"
              id={`avatar-preset-${i}`}
              onClick={() => onChange({ avatarUrl: url })}
              className={`relative cursor-pointer rounded-full overflow-hidden aspect-square border-2 transition-all ${
                profile.avatarUrl === url
                  ? "border-indigo-500 ring-2 ring-indigo-500/30 scale-105"
                  : "border-slate-750 hover:border-slate-500"
              }`}
            >
              <img src={url} alt={`Preset ${i}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Gallery Image Upload System */}
        <div className="space-y-1.5">
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Or Upload From Gallery
          </label>
          <div
            id="gallery-avatar-dropzone"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1.5 select-none ${
              isDragging
                ? "border-indigo-500 bg-indigo-500/10 text-indigo-300 scale-[0.98]"
                : "border-slate-700 hover:border-slate-550 bg-slate-800/40 text-slate-400 hover:text-slate-200"
            }`}
          >
            <input
              type="file"
              id="gallery-avatar-file-input"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <div className="p-2 bg-slate-800/80 rounded-full border border-slate-700/60 text-indigo-400 shadow-sm">
              <Upload size={16} />
            </div>
            <div>
              <p className="text-xs font-medium">Click to select photo or drag here</p>
              <p className="text-[9px] text-slate-500 mt-0.5 font-mono">Supports PNG, JPG, WEBP, GIF</p>
            </div>
          </div>
        </div>

        {/* Custom Image URL Input */}
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Or Paste Custom Image URL
          </label>
          <input
            type="text"
            id="profile-avatar-url-input"
            value={(profile.avatarUrl || "").startsWith("data:") ? "[Uploaded Image Binary]" : profile.avatarUrl || ""}
            onChange={(e) => {
              if (e.target.value !== "[Uploaded Image Binary]") {
                onChange({ avatarUrl: e.target.value });
              }
            }}
            placeholder="https://images.unsplash.com/..."
            className="w-full px-4 py-2 bg-slate-800/40 border border-slate-750 rounded-xl text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 font-mono transition-all"
          />
        </div>
      </div>

      {/* Status indicator selection */}
      <div className="space-y-3">
        <label className="block text-xs font-medium text-slate-400">
          Pulse Status Indicator
        </label>
        <div className="grid grid-cols-5 gap-2" id="status-pickers-grid">
          {[
            { id: "active", label: "Active", color: "bg-green-500" },
            { id: "away", label: "Away", color: "bg-amber-500" },
            { id: "busy", label: "Busy", color: "bg-rose-500" },
            { id: "offline", label: "Offline", color: "bg-slate-400" },
            { id: "hidden", label: "None", color: "bg-transparent border border-slate-600" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              id={`status-toggle-${item.id}`}
              onClick={() => handleStatusChange(item.id as StatusType)}
              className={`flex flex-col items-center gap-1.5 py-2 px-1 rounded-xl border text-[11px] font-medium transition-all cursor-pointer ${
                profile.status === item.id
                  ? "bg-indigo-600/20 border-indigo-500 text-white"
                  : "bg-slate-800/40 border-slate-755 hover:border-slate-600 text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${item.color} ${item.id !== "hidden" && item.id !== "offline" ? "animate-pulse" : ""}`} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Typography selection */}
      <div className="space-y-3">
        <label className="block text-xs font-medium text-slate-400">
          Aesthetic Typography
        </label>
        <div className="grid grid-cols-4 gap-2" id="font-pickers-grid">
          {[
            { id: "sans", label: "Inter", desc: "Modern UI", fontClass: "font-sans" },
            { id: "space", label: "Space", desc: "Tech display", fontClass: "font-space" },
            { id: "serif", label: "Playfair", desc: "Editorial", fontClass: "font-serif" },
            { id: "mono", label: "Mono", desc: "JetBrains", fontClass: "font-mono" },
          ].map((themeFont) => (
            <button
              key={themeFont.id}
              type="button"
              id={`font-set-${themeFont.id}`}
              onClick={() => handleFontChange(themeFont.id as FontFamilyType)}
              className={`flex flex-col items-center text-center p-2 rounded-xl border transition-all cursor-pointer ${
                profile.fontFamily === themeFont.id
                  ? "bg-indigo-900/30 border-indigo-500 text-white shadow-md shadow-indigo-950/25"
                  : "bg-slate-800/40 border-slate-755 hover:border-slate-600 text-slate-450 hover:text-slate-250"
              }`}
            >
              <span className={`text-base font-bold mb-0.5 ${themeFont.fontClass}`}>Aa</span>
              <span className="text-[10px] font-medium block whitespace-nowrap">{themeFont.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer Branding Text */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">
          Custom Brand / Copyright Footer
        </label>
        <input
          type="text"
          id="profile-footer-input"
          value={profile.poweredByText}
          onChange={(e) => onChange({ poweredByText: e.target.value })}
          placeholder="e.g. Powered by YourBrand © 2026"
          className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
        />
      </div>
    </div>
  );
}
