import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Bell, ChevronDown } from "lucide-react";
import { profile } from "../mock/mock";
import { playHover, playClick } from "../hooks/useSound";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", to: "/browse" },
    { label: "TV Shows", to: "/browse" },
    { label: "Movies", to: "/browse" },
    { label: "New & Popular", to: "/browse" },
    { label: "My List", to: "/browse" },
    { label: "Browse by Languages", to: "/browse" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-14 py-4 flex items-center justify-between transition-colors duration-300"
      style={{
        background: scrolled
          ? "#141414"
          : "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div className="flex items-center gap-8">
        <Link
          to="/browse"
          className="text-[#e50914] font-black tracking-tighter text-2xl md:text-3xl"
          onMouseEnter={playHover}
          onClick={playClick}
        >
          NETFLIX
        </Link>
        <ul className="hidden lg:flex items-center gap-5 text-sm text-white/80">
          {links.map((l, i) => (
            <li key={i}>
              <button
                onMouseEnter={playHover}
                onClick={() => { playClick(); navigate(l.to); }}
                className={`hover:text-white transition ${
                  i === 0 && location.pathname === "/browse"
                    ? "text-white font-semibold"
                    : ""
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4 md:gap-6 text-white">
        <button onMouseEnter={playHover} onClick={playClick}>
          <Search size={20} />
        </button>
        <span className="hidden md:inline text-sm text-white/80">Kids</span>
        <button onMouseEnter={playHover} onClick={playClick}>
          <Bell size={20} />
        </button>
        <button className="flex items-center gap-2" onMouseEnter={playHover} onClick={() => { playClick(); navigate("/profiles"); }}>
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-8 h-8 rounded object-cover"
          />
          <ChevronDown size={16} />
        </button>
      </div>
    </nav>
  );
}
