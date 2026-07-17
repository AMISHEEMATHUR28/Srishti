import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Volume2, Pause, Play as PlayIcon, SkipForward } from "lucide-react";
import { seasons, posters, show } from "../mock/mock";
import { playTaDum, playClick, playWhoosh } from "../hooks/useSound";

function findEpisode(id) {
  for (const s of seasons) {
    const ep = s.episodes.find((e) => e.id === id);
    if (ep) return { ep, season: s };
  }
  return null;
}

export default function Watch() {
  const { episodeId } = useParams();
  const navigate = useNavigate();
  const found = useMemo(() => findEpisode(episodeId), [episodeId]);
  const [phase, setPhase] = useState("tadum"); // tadum -> playing
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const isFinale = episodeId === "s4e4";

  useEffect(() => {
    playTaDum();
    const t = setTimeout(() => setPhase("playing"), 3500);
    return () => clearTimeout(t);
  }, [episodeId]);

  useEffect(() => {
    if (phase !== "playing" || paused) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 0.4));
    }, 100);
    return () => clearInterval(id);
  }, [phase, paused]);

  useEffect(() => {
    if (isFinale && phase === "playing" && !showConfetti) {
      const t = setTimeout(() => setShowConfetti(true), 800);
      return () => clearTimeout(t);
    }
  }, [isFinale, phase, showConfetti]);

  if (!found) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Episode not found. <button className="ml-2 underline" onClick={() => navigate("/browse")}>Go back</button>
      </div>
    );
  }

  const { ep, season } = found;

  return (
    <div className="fixed inset-0 bg-black text-white overflow-hidden">
      {phase === "tadum" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="text-[#e50914] font-black tracking-tighter"
            style={{
              fontSize: "clamp(80px, 18vw, 220px)",
              letterSpacing: "-0.06em",
              animation: "netflixIntroZoom 3.4s cubic-bezier(.5,0,.75,0) forwards",
              animationDelay: "0.4s",
              textShadow: "0 0 60px rgba(229,9,20,0.6)",
            }}
          >
            N
          </div>
        </div>
      )}

      {phase === "playing" && (
        <>
          {/* Fake video with slow zoom */}
          <img
            src={posters[ep.thumb]}
            alt={ep.title}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              animation: "kenburns 30s ease-in-out infinite alternate",
            }}
          />
          <style>{`
            @keyframes kenburns {
              0% { transform: scale(1) translate(0,0); }
              100% { transform: scale(1.15) translate(-2%, -2%); }
            }
          `}</style>
          <div className="absolute inset-0 bg-black/30" />

          {/* Finale special content */}
          {isFinale && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center px-6" style={{ animation: "fadeInUp 1.4s ease forwards" }}>
                <div className="text-white/80 tracking-[0.4em] text-sm mb-3">SEASON 4 · FINALE</div>
                <div
                  className="font-black leading-none"
                  style={{
                    fontSize: "clamp(48px, 9vw, 130px)",
                    color: "#fff",
                    letterSpacing: "-0.03em",
                    textShadow: "0 0 40px rgba(229,9,20,0.6), 0 6px 24px rgba(0,0,0,0.7)",
                  }}
                >
                  Happy 27th,
                </div>
                <div
                  className="font-black leading-none mt-2"
                  style={{
                    fontSize: "clamp(60px, 12vw, 180px)",
                    color: "#e50914",
                    letterSpacing: "-0.04em",
                    textShadow: "0 0 60px rgba(229,9,20,0.7)",
                  }}
                >
                  Srishti
                </div>
                <div className="mt-6 text-white/85 text-base md:text-xl max-w-2xl mx-auto" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>
                  The world spun a little brighter the day you arrived. Here's to another season of laughter, adventures, and being the absolute star that you are. Love you always. 🎂
                </div>
              </div>
            </div>
          )}

          {/* Confetti */}
          {showConfetti && (
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 80 }).map((_, i) => {
                const colors = ["#e50914", "#f5a623", "#7ed321", "#4a90e2", "#e94b8a", "#ffffff"];
                const c = colors[i % colors.length];
                const left = Math.random() * 100;
                const delay = Math.random() * 3;
                const dur = 3 + Math.random() * 3;
                return (
                  <span
                    key={i}
                    className="confetti-piece"
                    style={{
                      left: `${left}%`,
                      background: c,
                      animationDuration: `${dur}s`,
                      animationDelay: `${delay}s`,
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex items-center gap-4 bg-gradient-to-b from-black/70 to-transparent">
            <button
              className="nx-btn flex items-center gap-2 text-white/90 hover:text-white"
              onClick={() => { playClick(); playWhoosh(); navigate("/browse"); }}
            >
              <ArrowLeft size={26} />
              <span className="hidden md:inline">Back to Browse</span>
            </button>
            <div className="ml-2 md:ml-4">
              <div className="text-white/70 text-xs md:text-sm">{show.title} · S{season.number} E{ep.number}</div>
              <div className="text-white font-semibold text-sm md:text-lg">{ep.title}</div>
            </div>
          </div>

          {/* Bottom controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-black/80 to-transparent">
            <div className="w-full h-1 bg-white/20 rounded overflow-hidden mb-4">
              <div
                className="h-full bg-[#e50914] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center gap-4 md:gap-6">
              <button
                className="nx-btn"
                onClick={() => { playClick(); setPaused((p) => !p); }}
              >
                {paused ? <PlayIcon size={28} fill="white" /> : <Pause size={28} />}
              </button>
              <button className="nx-btn" onClick={playClick}>
                <SkipForward size={26} />
              </button>
              <Volume2 size={22} className="text-white/80" />
              <div className="ml-auto text-white/70 text-sm hidden md:block">{ep.duration} left</div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
