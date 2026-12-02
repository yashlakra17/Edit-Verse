import { Sparkles, Scissors, Package, Smartphone, Clapperboard, Megaphone, MonitorPlay, Image } from "lucide-react";

export const services = [
  { icon: Sparkles, title: "AI UGC Video Ads", text: "Authentic, creator-style video ads built with AI to test hooks fast and keep your cost per result low." },
  { icon: Scissors, title: "Professional Video Editing", text: "Clean cuts, sharp pacing, color and sound design that make your footage feel finished." },
  { icon: Package, title: "Product Commercials", text: "Cinematic product films that show off details, features and the reason to buy." },
  { icon: Smartphone, title: "Social Media Reels", text: "Vertical short-form videos made for Instagram, TikTok and YouTube Shorts." },
  { icon: Clapperboard, title: "Brand Promotional Videos", text: "Story-led videos that explain who you are and why customers should care." },
  { icon: Megaphone, title: "Creative Ad Campaigns", text: "Concept to launch: multi-format ad sets that share one idea across every channel." },
  { icon: MonitorPlay, title: "YouTube Video Editing", text: "Retention-focused edits for creators and brands, from long-form to channel trailers." },
  { icon: Image, title: "Thumbnail Design", text: "Click-worthy thumbnails with bold type and clear focus that lift your views." },
];

export const serviceOptions = services.map((s) => s.title);
