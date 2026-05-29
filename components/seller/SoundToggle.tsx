"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useAppStore } from "@/store/app-store";

export function SoundToggle() {
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const toggleSound = useAppStore((s) => s.toggleSound);

  return (
    <button
      onClick={toggleSound}
      className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:bg-white/20"
    >
      {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
      {soundEnabled ? "Sound On" : "Muted"}
    </button>
  );
}
