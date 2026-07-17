import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Play, Plus, ThumbsUp, Share2, ChevronDown } from "lucide-react";
import { show, seasons, heroImages, posters } from "../mock/mock";
import { playClick, playHover } from "../hooks/useSound";

export default function ShowPage() {
  const navigate = useNavigate();
  const [activeSeason, setActiveSeason] = useState(0);
  const [seasonOpen, setSeasonOpen] = useState(false);

  const season = seasons[activeSeason];

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full h-[75vh] overflow-hidden">
        <img
          src={heroImages[activeSeason % heroImages.length]}
          alt="show hero"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 25%" }}
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-x-0 bottom-0 h-40 hero-bottom" />

        <div className="relative z-10 h-full flex items-end pb-14 px-4 md:px-14">
          <div className="max-w-2xl">
            <div className="text-white/70 text-xs md:text-sm tracking-[0.3em] mb-2 flex items-center gap-3">
              <span className="inline-block w-7 h-5 rounded-sm bg-[#e50914] text-white text-[10px] font-black flex items-center justify-center">N</span>
              <span>LIMITED SERIES</span>
            </div>
            <h1
              className="text-white font-black leading-none mb-3"
              style={{
                fontSize: "clamp(40px, 6vw, 80px)",
                letterSpacing: "-0.03em",
                textShadow: "0 4px 20px rgba(0,0,0,0.6)",
              }}
            >
              {show.title}
            </h1>
            <p className="text-white/80 italic mb-3">{show.tagline}</p>
            <div className="flex items-center gap-3 text-white/90 text-sm mb-4 flex-wrap">
              <span className="text-green-400 font-semibold">{show.match}% Match</span>
              <span>{show.year}</span>
              <span className="px-1.5 border border-white/40 text-xs">{show.maturity}</span>
              <span>{show.seasons} Seasons</span>
              <span className="px-1.5 border border-white/40 text-xs">HD</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                className="nx-btn flex items-center gap-2 px-8 py-3 bg-white hover:bg-white/85 text-black font-semibold rounded"
                onMouseEnter={playHover}
                onClick={() => { playClick(); navigate("/watch/s1e1"); }}
              >
                <Play size={22} fill="black" /> Play
              </button>
              <button
                className="nx-btn w-11 h-11 rounded-full border-2 border-white/60 hover:border-white text-white flex items-center justify-center"
                onMouseEnter={playHover} onClick={playClick} title="My List"
              >
                <Plus size={20} />
              </button>
              <button
                className="nx-btn w-11 h-11 rounded-full border-2 border-white/60 hover:border-white text-white flex items-center justify-center"
                onMouseEnter={playHover} onClick={playClick} title="Rate"
              >
                <ThumbsUp size={18} />
              </button>
              <button
                className="nx-btn w-11 h-11 rounded-full border-2 border-white/60 hover:border-white text-white flex items-center justify-center"
                onMouseEnter={playHover} onClick={playClick} title="Share"
              >
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="px-4 md:px-14 mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 text-white/90">
          <p className="text-base md:text-lg leading-relaxed">{show.description}</p>
        </div>
        <div className="text-white/70 text-sm space-y-2">
          <div><span className="text-white/50">Cast: </span>{show.cast.join(", ")}</div>
          <div><span className="text-white/50">Genres: </span>{show.genres.join(", ")}</div>
          <div><span className="text-white/50">This show is: </span>Heartwarming, Uplifting, Chaotic Good</div>
        </div>
      </div>

      {/* Episode selector */}
      <div className="px-4 md:px-14 mt-10 flex items-center justify-between">
        <h2 className="text-white text-2xl font-semibold">Episodes</h2>
        <div className="relative">
          <button
            className="nx-btn flex items-center gap-2 px-4 py-2 border border-white/40 hover:border-white text-white text-sm md:text-base"
            onMouseEnter={playHover}
            onClick={() => { playClick(); setSeasonOpen((v) => !v); }}
          >
            Season {season.number}: {season.title}
            <ChevronDown size={18} className={`transition ${seasonOpen ? "rotate-180" : ""}`} />
          </button>
          {seasonOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-neutral-900 border border-white/10 shadow-2xl z-30">
              {seasons.map((s, i) => (
                <button
                  key={s.number}
                  onMouseEnter={playHover}
                  onClick={() => { playClick(); setActiveSeason(i); setSeasonOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-white/10 transition ${
                    i === activeSeason ? "text-white" : "text-white/70"
                  }`}
                >
                  <div className="font-semibold">Season {s.number}</div>
                  <div className="text-white/50 text-xs">{s.subtitle}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-4 md:px-14 mt-3 text-white/60 text-sm">{season.subtitle}</div>

      {/* Episode list */}
      <div className="px-4 md:px-14 mt-4 divide-y divide-white/10 border-t border-white/10">
        {season.episodes.map((ep) => (
          <div
            key={ep.id}
            className="group grid grid-cols-[40px_180px_1fr_60px] md:grid-cols-[60px_260px_1fr_80px] gap-3 md:gap-6 items-center py-4 hover:bg-white/5 cursor-pointer transition rounded"
            onMouseEnter={playHover}
            onClick={() => { playClick(); navigate(`/watch/${ep.id}`); }}
          >
            <div className="text-white/60 text-xl md:text-2xl font-light text-center">{ep.number}</div>
            <div className="relative rounded overflow-hidden">
              <img
                src={posters[ep.thumb]}
                alt={ep.title}
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                  <Play size={20} fill="black" className="ml-0.5" />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div className="text-white font-semibold text-sm md:text-base">{ep.title}</div>
                <div className="text-white/60 text-xs md:text-sm shrink-0">{ep.duration}</div>
              </div>
              <p className="text-white/60 text-xs md:text-sm mt-1 line-clamp-2 md:line-clamp-none">
                {ep.synopsis}
              </p>
            </div>
            <div className="text-white/50 text-xs text-right">{ep.year}</div>
          </div>
        ))}
      </div>

      <div className="h-24" />
    </div>
  );
}
