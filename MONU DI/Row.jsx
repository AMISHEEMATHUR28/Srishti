import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, Play, Plus, ThumbsUp, ChevronDown } from "lucide-react";
import { posters, rowTitles } from "../mock/mock";
import { playHover, playClick } from "../hooks/useSound";

export default function Row({ title, items }) {
  const scrollerRef = useRef(null);
  const navigate = useNavigate();
  const titles = rowTitles[title] || [];

  const scrollBy = (dir) => {
    playClick();
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: dir * scrollerRef.current.clientWidth * 0.9,
      behavior: "smooth",
    });
  };

  return (
    <section className="pl-4 md:pl-14 mt-8 md:mt-10 group/row relative">
      <h2 className="text-white text-lg md:text-2xl font-semibold mb-3">{title}</h2>

      <button
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 h-[140px] md:h-[160px] w-6 md:w-10 bg-black/50 hover:bg-black/70 opacity-0 group-hover/row:opacity-100 transition flex items-center justify-center text-white"
        onClick={() => scrollBy(-1)}
      >
        <ChevronLeft size={28} />
      </button>
      <button
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 h-[140px] md:h-[160px] w-6 md:w-10 bg-black/50 hover:bg-black/70 opacity-0 group-hover/row:opacity-100 transition flex items-center justify-center text-white"
        onClick={() => scrollBy(1)}
      >
        <ChevronRight size={28} />
      </button>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex gap-2 md:gap-3 overflow-x-auto pr-4 md:pr-14 pb-16"
        style={{ scrollBehavior: "smooth" }}
      >
        {items.map((posterIdx, i) => (
          <div
            key={`${title}-${i}`}
            className="nx-row-item shrink-0 w-[240px] md:w-[300px]"
          >
            <div
              className="nx-card relative rounded-md overflow-hidden bg-neutral-900 cursor-pointer"
              onMouseEnter={playHover}
              onClick={() => { playClick(); navigate("/show"); }}
            >
              <div className="aspect-video w-full">
                <img
                  src={posters[posterIdx]}
                  alt={titles[i] || "episode"}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Expanded card content (visible on hover due to scale) */}
              <div className="px-3 py-3 bg-neutral-900">
                <div className="flex items-center gap-2 mb-2">
                  <button
                    className="nx-btn w-8 h-8 rounded-full bg-white hover:bg-white/85 flex items-center justify-center"
                    onClick={(e) => { e.stopPropagation(); playClick(); navigate("/watch/s4e4"); }}
                  >
                    <Play size={14} fill="black" className="ml-0.5" />
                  </button>
                  <button
                    className="nx-btn w-8 h-8 rounded-full border border-white/50 hover:border-white flex items-center justify-center text-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    className="nx-btn w-8 h-8 rounded-full border border-white/50 hover:border-white flex items-center justify-center text-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ThumbsUp size={14} />
                  </button>
                  <button
                    className="nx-btn ml-auto w-8 h-8 rounded-full border border-white/50 hover:border-white flex items-center justify-center text-white"
                    onClick={(e) => { e.stopPropagation(); playClick(); navigate("/show"); }}
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>
                <div className="text-white text-sm font-semibold truncate">
                  {titles[i] || "Untitled"}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-white/70 mt-1">
                  <span className="text-green-400 font-semibold">98% Match</span>
                  <span className="px-1 border border-white/40 text-[10px]">HD</span>
                  <span>4 Seasons</span>
                </div>
                <div className="flex flex-wrap items-center gap-1 text-[11px] text-white/70 mt-1">
                  <span>Feel-Good</span>
                  <span className="text-white/40">•</span>
                  <span>Family</span>
                  <span className="text-white/40">•</span>
                  <span>Comedy</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
