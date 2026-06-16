import React, { useState } from "react";
import { UserProfile, BioLink, PlatformType } from "../types";
import { Copy, Check, Download, FileCode, Code, CheckSquare } from "lucide-react";

interface ExportPanelProps {
  profile: UserProfile;
}

export default function ExportPanel({ profile }: ExportPanelProps) {
  const [copied, setCopied] = useState(false);

  // Generates the production-ready standalone HTML code for deployment
  const generateStandaloneHTML = (): string => {
    const isThemeLight = profile.theme.includes("light") || profile.theme === "celaine-lavender";
    // Generate font style block
    let googleFontsImport = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">`;
    
    let fontStyleCss = "";
    if (profile.fontFamily === "sans") {
      fontStyleCss = "font-family: 'Inter', sans-serif;";
    } else if (profile.fontFamily === "space") {
      fontStyleCss = "font-family: 'Space Grotesk', sans-serif;";
    } else if (profile.fontFamily === "serif") {
      fontStyleCss = "font-family: 'Playfair Display', serif;";
    } else if (profile.fontFamily === "mono") {
      fontStyleCss = "font-family: 'JetBrains Mono', monospace;";
    }

    // Determine backgroung styles & keyframes
    let backgroundCss = "";
    let backgroundClasses = "";
    let textThemeClass = "text-gray-200";
    let titleThemeClass = "text-white";
    let subTitleThemeClass = "text-indigo-300";
    let bioQuoteThemeClass = "text-gray-400";
    let footerThemeClass = "text-gray-500 border-white/5";

    if (profile.theme === "cosmic") {
      backgroundCss = `
        body {
            background: linear-gradient(-45deg, #1e1b4b, #311042, #0f172a, #1e293b);
            background-size: 400% 400%;
            animation: gradientBG 15s ease infinite;
        }
      `;
    } else if (profile.theme === "aurora") {
      backgroundCss = `
        body {
            background: linear-gradient(-45deg, #050505, #111827, #022c22, #0f172a);
            background-size: 400% 400%;
            animation: gradientBG 12s ease infinite;
        }
      `;
      subTitleThemeClass = "text-emerald-400";
    } else if (profile.theme === "sunset") {
      backgroundCss = `
        body {
            background: linear-gradient(-45deg, #2e1065, #4c0519, #7c1212, #1e1b4b);
            background-size: 400% 400%;
            animation: gradientBG 14s ease infinite;
        }
      `;
      subTitleThemeClass = "text-rose-400";
    } else if (profile.theme === "cyber") {
      backgroundCss = `
        body {
            background: linear-gradient(-45deg, #09090b, #1e1b4b, #581c87, #020617);
            background-size: 400% 400%;
            animation: gradientBG 10s ease infinite;
        }
      `;
      subTitleThemeClass = "text-purple-400";
    } else if (profile.theme === "light-gradient") {
      backgroundCss = `
        body {
            background: linear-gradient(-45deg, #f3f4f6, #fce7f3, #e0f2fe, #f5f3ff);
            background-size: 400% 400%;
            animation: gradientBG 15s ease infinite;
        }
      `;
      textThemeClass = "text-slate-700";
      titleThemeClass = "text-slate-900";
      subTitleThemeClass = "text-indigo-650";
      bioQuoteThemeClass = "text-slate-500";
      footerThemeClass = "text-slate-400 border-slate-250";
    } else if (profile.theme === "celaine-lavender") {
      backgroundCss = `
        body {
            background: linear-gradient(-45deg, #fff1f2, #fdf4f5, #f5f3ff, #fae8ff, #f3e8ff);
            background-size: 400% 400%;
            animation: gradientBG 12s ease infinite;
        }
      `;
      textThemeClass = "text-slate-700";
      titleThemeClass = "text-slate-900";
      subTitleThemeClass = "text-indigo-650 font-semibold";
      bioQuoteThemeClass = "text-slate-500";
      footerThemeClass = "text-slate-450 border-rose-100";
    } else if (profile.theme === "minimal-dark") {
      backgroundCss = `
        body {
            background-color: #09090b;
        }
      `;
      subTitleThemeClass = "text-zinc-400";
    } else if (profile.theme === "minimal-light") {
      backgroundCss = `
        body {
            background-color: #f9fafb;
        }
      `;
      textThemeClass = "text-zinc-800";
      titleThemeClass = "text-zinc-950";
      subTitleThemeClass = "text-zinc-650";
      bioQuoteThemeClass = "text-zinc-500";
      footerThemeClass = "text-zinc-400 border-zinc-200";
    }

    // Determine Glassmorphism classes
    let glassClass = "";
    if (profile.glassLevel === "none") {
      glassClass = isThemeLight ? "bg-white border border-gray-205" : "bg-zinc-900 border border-zinc-800";
    } else if (profile.glassLevel === "low") {
      glassClass = isThemeLight ? "bg-white/50 backdrop-blur-xs border border-white/30" : "bg-white/2 backdrop-blur-xs border border-white/5";
    } else if (profile.glassLevel === "medium") {
      glassClass = isThemeLight ? "bg-white/70 backdrop-blur-md border border-white/40" : "bg-white/5 backdrop-blur-md border border-white/10";
    } else if (profile.glassLevel === "high") {
      glassClass = isThemeLight ? "bg-white/85 backdrop-blur-xl border border-white/60" : "bg-white/12 backdrop-blur-xl border border-white/20";
    }

    // Border and Accent Styles for Button links
    let buttonRadiusClass = "rounded-2xl";
    if (profile.borderStyle === "pill") {
      buttonRadiusClass = "rounded-full";
    } else if (profile.borderStyle === "rounded") {
      buttonRadiusClass = "rounded-2xl";
    } else if (profile.borderStyle === "sharp") {
      buttonRadiusClass = "rounded-none";
    }

    // Generate links list markup
    const linksMarkup = profile.links
      .filter((link) => link.enabled)
      .map((link) => {
        let buttonStyleClass = "";
        let hoverClass = "";

        // Determine specific platform brand hover colors
        if (profile.borderStyle === "outline") {
          buttonStyleClass = `bg-transparent border ${isThemeLight ? "border-slate-300 hover:bg-slate-100" : "border-white/20 hover:bg-white/5"}`;
        } else {
          if (link.platform === "youtube") {
            hoverClass = "hover:bg-red-600/20 hover:border-red-500/50";
          } else if (link.platform === "facebook") {
            hoverClass = "hover:bg-blue-600/20 hover:border-blue-500/50";
          } else if (link.platform === "github") {
            hoverClass = "hover:bg-slate-700/40 hover:border-slate-500/50";
          } else if (link.platform === "instagram") {
            hoverClass = "hover:bg-pink-600/20 hover:border-pink-500/50";
          } else if (link.platform === "twitter") {
            hoverClass = "hover:bg-sky-500/20 hover:border-sky-400/50";
          } else if (link.platform === "linkedin") {
            hoverClass = "hover:bg-indigo-600/20 hover:border-indigo-500/50";
          } else if (link.platform === "twitch") {
            hoverClass = "hover:bg-violet-650/20 hover:border-violet-500/50";
          } else if (link.platform === "spotify") {
            hoverClass = "hover:bg-green-600/20 hover:border-green-500/50";
          } else if (link.platform === "telegram") {
            hoverClass = "hover:bg-sky-500/20 hover:border-sky-550/50";
          } else {
            hoverClass = `hover:bg-indigo-600/20 hover:border-indigo-500/50`;
          }
          buttonStyleClass = `${isThemeLight ? "bg-slate-100/80 border-slate-200/50" : "bg-white/10 border-white/10"} ${hoverClass}`;
        }

        // Return button element
        return `
            <!-- ${link.platform} Link -->
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" 
               class="flex items-center justify-between px-6 py-4 ${buttonStyleClass} ${buttonRadiusClass} border transition-all duration-300 transform hover:-translate-y-1 group">
                <span class="font-medium ${isThemeLight ? "text-slate-800" : "text-white"}">${link.title}</span>
                <span class="text-gray-400 group-hover:text-indigo-400 transition-colors">→</span>
            </a>`;
      })
      .join("\n");

    // Live Pulse indicator markup
    let pulseColor = "bg-green-505";
    let isPulseVisible = true;
    if (profile.status === "active") pulseColor = "bg-green-500";
    else if (profile.status === "away") pulseColor = "bg-amber-500";
    else if (profile.status === "busy") pulseColor = "bg-rose-500";
    else if (profile.status === "offline") pulseColor = "bg-slate-400";
    else isPulseVisible = false;

    const pulseMarkup = isPulseVisible 
      ? `<span class="absolute bottom-2 right-2 ${pulseColor} w-4 h-4 rounded-full border-2 ${isThemeLight ? "border-slate-50" : "border-slate-900"} ${profile.status !== "offline" ? "animate-pulse" : ""}"></span>`
      : "";

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${profile.name} | Bio Links</title>
    <!-- Tailwind CSS dynamic link -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    ${googleFontsImport}
    <style>
        @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        ${backgroundCss}
        body {
            ${fontStyleCss}
        }
    </style>
</head>
<body class="${textThemeClass} min-h-screen flex flex-col items-center justify-center p-6 transition-colors duration-500">

    <!-- Primary Container -->
    <div class="w-full max-w-md text-center ${glassClass} p-8 rounded-3xl shadow-2xl transition-all">
        
        <!-- Profile Picture Header -->
        <div class="relative w-28 h-28 mx-auto mb-4">
            <img src="${profile.avatarUrl}" 
                 alt="${profile.name} Profile Picture" 
                 referrerpolicy="no-referrer"
                 class="rounded-full w-full h-full object-cover border-4 border-indigo-500/20 shadow-lg">
            ${pulseMarkup}
        </div>

        <!-- Name and Tagline -->
        <h1 class="text-2xl font-bold tracking-wide ${titleThemeClass}">${profile.name}</h1>
        <p class="text-sm ${subTitleThemeClass} mt-1 font-medium">${profile.headline}</p>
        <p class="text-xs ${bioQuoteThemeClass} mt-2 italic px-4">"${profile.bio}"</p>

        <!-- Social links & hyperlinks lists -->
        <div class="mt-8 space-y-4">
            ${linksMarkup}
        </div>

        <!-- Footer brand copyright -->
        <div class="mt-10 pt-4 border-t ${footerThemeClass} text-[10px] tracking-widest uppercase">
            ${profile.poweredByText}
        </div>

    </div>

</body>
</html>`;
  };

  const handleCopyCode = () => {
    const htmlCode = generateStandaloneHTML();
    navigator.clipboard.writeText(htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const htmlCode = generateStandaloneHTML();
    const blob = new Blob([htmlCode], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "index.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5" id="export-panel-component">
      <div className="bg-slate-800/25 border border-slate-755 p-4 rounded-2xl space-y-4 text-center">
        <div className="mx-auto w-12 h-12 bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-400 mb-2">
          <FileCode size={24} />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-250">Standalone Deployment Block</h4>
          <p className="text-xs text-slate-450 mt-1 max-w-sm mx-auto leading-relaxed">
            Download your customized link page as a pure, high-contrast, fully independent HTML file, perfect for hosting absolutely free on GitHub Pages, Vercel, or Netlify.
          </p>
        </div>

        <div className="flex gap-2 justify-center pt-1" id="export-buttons-group">
          <button
            type="button"
            id="btn-download-html"
            onClick={handleDownloadFile}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-650 hover:bg-indigo-550 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-900/10 cursor-pointer transition-all"
          >
            <Download size={14} /> Download index.html
          </button>
          
          <button
            type="button"
            id="btn-copy-code"
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-750 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
          >
            {copied ? (
              <>
                <Check size={14} className="text-emerald-400" /> Copied!
              </>
            ) : (
              <>
                <Copy size={14} /> Copy Source HTML
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code preview accordion */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden" id="code-preview-accordion">
        <div className="bg-slate-850/60 p-3 px-4 border-b border-slate-800 flex justify-between items-center text-xs">
          <span className="font-semibold text-slate-400 flex items-center gap-2">
            <Code size={12} /> Live Generated Code Preview
          </span>
          <span className="text-[10px] text-indigo-400 font-mono font-medium">index.html</span>
        </div>
        <div className="p-4 max-h-56 overflow-y-auto font-mono text-[9px] text-slate-450 bg-slate-950/80 leading-relaxed scrollbar">
          <pre>{generateStandaloneHTML()}</pre>
        </div>
      </div>

      {/* Checklist items for user hosting guide */}
      <div className="space-y-2 p-3.5 bg-indigo-950/15 border border-indigo-905/20 rounded-xl">
        <h5 className="text-[11px] font-bold text-indigo-350 tracking-wider uppercase">How to Host This Absolutely Free</h5>
        <ol className="list-decimal pl-4 text-[10px] text-slate-400 space-y-1">
          <li>Create a free account at GitHub.com</li>
          <li>Create a public repository named <code className="text-indigo-350 bg-indigo-950/40 px-1 py-0.5 rounded">github-username.github.io</code></li>
          <li>Upload your downloaded <code className="text-indigo-350 bg-indigo-950/40 px-1 py-0.5 rounded">index.html</code> inside it</li>
          <li>Go to Settings → Pages → Select branch main and click Save. Done!</li>
        </ol>
      </div>
    </div>
  );
}
