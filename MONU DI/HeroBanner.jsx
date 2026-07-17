import React from "react";
import { useNavigate } from "react-router-dom";
import { Play, Info, Plus } from "lucide-react";
import { show, heroImages } from "../mock/mock";
import { playClick, playHover } from "../hooks/useSound";

export default function HeroBanner() {
  const navigate = useNavigate();
  const img = heroImages[0];

  return (
    <section className="relative w-full h-[85vh] md:h-[95vh] overflow-hidden">
      <img
        src={img}
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center 30%" }}
      />
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-x-0 bottom-0 h-40 hero-bottom" />

      <div className="relative z-10 h-full flex items-end md:items-center pb-24 md:pb-0">
        <div className="px-4 md:px-14 max-w-2xl">
          <div className="text-white/70 text-sm md:text-base tracking-[0.3em] mb-2 flex items-center gap-3">
            <span className="inline-block w-8 h-6 rounded-sm bg-[#e50914] text-white text-[10px] font-black flex items-center justify-center">N</span>
            <span>LIMITED SERIES</span>
          </div>
          <h1
            className="text-white font-black leading-none mb-4"
            style={{
              fontSize: "clamp(40px, 7vw, 92px)",
              letterSpacing: "-0.03em",
              textShadow: "0 4px 20px rgba(0,0,0,0.6)",
            }}
          >
            {show.logoText}
          </h1>
          <div className="flex items-center gap-3 text-white/90 text-sm md:text-base mb-4">
            <span className="text-green-400 font-semibold">{show.match}% Match</span>
            <span>{show.year}</span>
            <span className="px-1.5 border border-white/40 text-xs">{show.maturity}</span>
            <span>{show.seasons} Seasons</span>
            <span className="px-1.5 border border-white/40 text-xs">HD</span>
          </div>
          <p className="text-white/90 text-base md:text-lg mb-6 max-w-xl" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
            {show.description}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              className="nx-btn flex items-center gap-2 px-6 md:px-8 py-2.5 md:py-3 bg-white hover:bg-white/85 text-black text-base md:text-lg font-semibold rounded"
              onMouseEnter={playHover}
              onClick={() => { playClick(); navigate("/watch/s4e4"); }}
            >
              <Play size={22} fill="black" /> Play
            </button>
            <button
              className="nx-btn flex items-center gap-2 px-6 md:px-8 py-2.5 md:py-3 bg-white/25 hover:bg-white/35 text-white text-base md:text-lg font-semibold rounded backdrop-blur"
              onMouseEnter={playHover}
              onClick={() => { playClick(); navigate("/show"); }}
            >
              <Info size={22} /> More Info
            </button>
            <button
              className="nx-btn hidden md:flex items-center justify-center w-11 h-11 rounded-full border-2 border-white/60 hover:border-white text-white"
              onMouseEnter={playHover}
              onClick={playClick}
              title="Add to My List"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute right-4 md:right-14 bottom-28 md:bottom-32 z-10 flex items-center gap-3">
        <div className="hidden md:block px-3 py-1 border-l-4 border-white/80 bg-black/40 text-white text-sm">
          {show.maturity}
        </div>
      </div>
    </section>
  );
}
