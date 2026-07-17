import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { playTaDum } from "../hooks/useSound";

export default function Splash() {
  const navigate = useNavigate();
  const [started, setStarted] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (!started) return;
    playTaDum();
    setAnimating(true);
    const t = setTimeout(() => navigate("/profiles"), 4200);
    return () => clearTimeout(t);
  }, [started, navigate]);

  return (
    <div
      className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={() => !started && setStarted(true)}
    >
      {!started && (
        <div className="flex flex-col items-center gap-8 animate-[fadeIn_600ms_ease_forwards]">
          <div className="text-[#e50914] font-black tracking-tighter select-none"
            style={{ fontSize: "clamp(48px, 10vw, 120px)", letterSpacing: "-0.06em" }}
          >
            NETFLIX
          </div>
          <button
            className="nx-btn px-8 py-3 bg-[#e50914] hover:bg-[#f6121d] text-white text-lg font-semibold rounded"
            onClick={(e) => { e.stopPropagation(); setStarted(true); }}
          >
            ▶  Play Intro
          </button>
          <p className="text-white/50 text-sm max-w-md text-center px-6">
            Click anywhere to begin the show. Sound on for the full experience 🔊
          </p>
        </div>
      )}

      {started && (
        <div className="relative">
          {/* Spotlight beams */}
          <div
            className="absolute inset-0 -m-40 rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, rgba(229,9,20,0.35), rgba(229,9,20,0) 70%)",
              filter: "blur(20px)",
              animation: "fadeIn 900ms ease forwards",
            }}
          />
          <div
            className="relative"
            style={{
              animation: animating
                ? "netflixIntroZoom 3.6s cubic-bezier(.5,0,.75,0) forwards"
                : "none",
              animationDelay: "0.4s",
            }}
          >
            <div
              className="font-black tracking-tighter"
              style={{
                color: "#e50914",
                fontSize: "clamp(72px, 14vw, 180px)",
                letterSpacing: "-0.06em",
                textShadow: "0 0 40px rgba(229,9,20,0.6)",
              }}
            >
              N
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
