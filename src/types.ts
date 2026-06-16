export type PlatformType =
  | "youtube"
  | "facebook"
  | "github"
  | "instagram"
  | "twitter"
  | "linkedin"
  | "tiktok"
  | "twitch"
  | "spotify"
  | "telegram"
  | "website"
  | "custom";

export type StatusType = "active" | "away" | "busy" | "offline" | "hidden";

export type ThemeType =
  | "cosmic"
  | "aurora"
  | "sunset"
  | "cyber"
  | "celaine-lavender"
  | "minimal-dark"
  | "minimal-light"
  | "light-gradient";

export type BorderStyleType = "pill" | "rounded" | "sharp" | "outline";

export interface BioLink {
  id: string;
  title: string;
  url: string;
  platform: PlatformType;
  clicks: number;
  enabled: boolean;
  accentClass?: string;
}

export type FontFamilyType = "sans" | "space" | "serif" | "mono";

export interface UserProfile {
  name: string;
  headline: string;
  bio: string;
  avatarUrl: string;
  status: StatusType;
  fontFamily: FontFamilyType;
  theme: ThemeType;
  borderStyle: BorderStyleType;
  accentColor: string; // Hex color or named tailwind classes
  glassLevel: "none" | "low" | "medium" | "high";
  links: BioLink[];
  customBackground?: string; // Hex or linear gradient
  poweredByText: string;
}
