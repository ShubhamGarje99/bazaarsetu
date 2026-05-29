"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, X, Wand2 } from "lucide-react";

interface VoiceQuickListModalProps {
  open: boolean;
  onClose: () => void;
  onFill: (data: { name: string; price: number; stock: number; category: string; tags: string[] }) => void;
}

export function VoiceQuickListModal({ open, onClose, onFill }: VoiceQuickListModalProps) {
  const [phase, setPhase] = useState<"idle" | "listening" | "transcribing" | "done">("idle");
  const [text, setText] = useState("");

  useEffect(() => {
    if (!open) {
      setPhase("idle");
      setText("");
    }
  }, [open]);

  const startListening = () => {
    setPhase("listening");
    setTimeout(() => {
      setPhase("transcribing");
      const simulated = "Add 10 kilograms of premium Basmati Rice for 120 rupees per kg with grocery and organic tags.";
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setText(simulated.slice(0, i));
        if (i >= simulated.length) {
          clearInterval(interval);
          setPhase("done");
        }
      }, 30);
    }, 1500);
  };

  const handleApply = () => {
    onFill({
      name: "Premium Basmati Rice",
      price: 120,
      stock: 10,
      category: "Grocery & Dairy",
      tags: ["grocery", "organic"],
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-md rounded-3xl bg-dark-card p-6 border border-dark-border shadow-glass"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Voice Quick-List</h3>
              <button onClick={onClose} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {phase === "idle" && (
              <div className="flex flex-col items-center py-8">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={startListening}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white shadow-glow"
                >
                  <Mic size={32} />
                </motion.button>
                <p className="mt-4 text-sm text-white/70">Tap to start voice input</p>
              </div>
            )}

            {phase === "listening" && (
              <div className="flex flex-col items-center py-8">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                  <div className="flex gap-1">
                    <motion.div animate={{ height: [8, 24, 8] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 rounded-full bg-red-400" />
                    <motion.div animate={{ height: [12, 32, 12] }} transition={{ repeat: Infinity, duration: 0.7 }} className="w-1.5 rounded-full bg-red-400" />
                    <motion.div animate={{ height: [8, 20, 8] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-1.5 rounded-full bg-red-400" />
                    <motion.div animate={{ height: [14, 28, 14] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1.5 rounded-full bg-red-400" />
                  </div>
                </div>
                <p className="mt-4 text-sm text-white/70">Listening...</p>
              </div>
            )}

            {(phase === "transcribing" || phase === "done") && (
              <div className="py-4">
                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-sm leading-relaxed text-white/90">
                    {text.split(" ").map((word, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={i > text.split(" ").length - 4 ? "text-emerald-400" : ""}
                      >
                        {word}{" "}
                      </motion.span>
                    ))}
                  </p>
                </div>
                {phase === "done" && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleApply}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-semibold text-white"
                  >
                    <Wand2 size={16} /> Auto-fill Product Form
                  </motion.button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
