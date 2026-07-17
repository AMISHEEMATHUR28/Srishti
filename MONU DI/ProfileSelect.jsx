import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { profile } from "../mock/mock";
import { playSelect, playHover } from "../hooks/useSound";
import { Pencil } from "lucide-react";

export default function ProfileSelect() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  const otherProfiles = [
    { name: "Mom", color: "#f5a623", initial: "M" },
    { name: "Dad", color: "#4a90e2", initial: "D" },
    { name: "Bhaiya", color: "#7ed321", initial: "B" },
    { name: "Kids", color: "#e94b8a", initial: "K", isKids: true },
  ];

  const onSelect = (isMain) => {
    playSelect();
    if (isMain) {
      setTimeout(() => navigate("/browse"), 350);
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center px-6">
      <div className="absolute top-6 left-8 text-[#e50914] font-black tracking-tighter text-3xl md:text-4xl">
        NETFLIX
      </div>

      <div
        className="text-white"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 600ms ease, transform 600ms ease",
        }}
      >
        <h1 className="text-3xl md:text-6xl font-normal text-center mb-12 text-white/95">
          Who's watching?
        </h1>

        <div className="flex flex-wrap items-start justify-center gap-6 md:gap-10">
          {/* Srishti — the star */}
          <button
            className="group flex flex-col items-center gap-3"
            onClick={() => onSelect(true)}
            onMouseEnter={playHover}
          >
            <div
              className="profile-avatar rounded-md overflow-hidden relative"
              style={{ width: 160, height: 160 }}
            >
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-4 ring-transparent group-hover:ring-white rounded-md transition" />
            </div>
            <div className="text-white/70 group-hover:text-white text-lg md:text-xl transition">
              {profile.name}
            </div>
            <div className="text-[#e50914] text-xs font-semibold tracking-widest opacity-0 group-hover:opacity-100 transition">
              THE BIRTHDAY GIRL 🎂
            </div>
          </button>

          {otherProfiles.map((p) => (
            <button
              key={p.name}
              className="group flex flex-col items-center gap-3"
              onClick={() => {
                playSelect();
                // Non-main profiles show a fun message
                alert(
                  `Sorry ${p.name}! Only Srishti has access to this show today. It's her birthday 🎉`
                );
              }}
              onMouseEnter={playHover}
            >
              <div
                className="profile-avatar rounded-md overflow-hidden relative flex items-center justify-center text-6xl font-bold"
                style={{
                  width: 160,
                  height: 160,
                  background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)`,
                }}
              >
                <span className="text-white/90">{p.initial}</span>
                {p.isKids && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/90 text-black text-xs px-3 py-0.5 rounded-full font-bold">
                    KIDS
                  </div>
                )}
              </div>
              <div className="text-white/70 group-hover:text-white text-lg md:text-xl transition">
                {p.name}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            className="nx-btn flex items-center gap-2 px-6 py-2 border border-white/40 text-white/70 hover:text-white hover:border-white tracking-[0.25em] text-sm"
            onMouseEnter={playHover}
            onClick={() => alert("Nope, only Srishti gets edited today 😂")}
          >
            <Pencil size={16} /> MANAGE PROFILES
          </button>
        </div>

        <p className="text-center mt-10 text-white/40 text-sm">
          Click on <span className="text-white">Srishti</span> to enter the show.
        </p>
      </div>
    </div>
  );
}
