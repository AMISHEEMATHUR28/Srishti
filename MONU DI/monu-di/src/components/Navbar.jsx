import { useEffect, useState } from "react";
import { Bell, ChevronDown, Search } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { defaultImageConfig, imageConfig } from "../config/imageConfig";
import contentConfig from "../config/contentConfig";
import { playClick, playHover } from "../hooks/useSound";
import { setImageFallback } from "../utils/imageFallback";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const content = contentConfig.navbar;
  const profile = contentConfig.profile;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`app-nav ${scrolled ? "scrolled" : ""}`} aria-label="Primary">
      <div className="nav-left">
        <Link
          to="/browse"
          className="nav-brand"
          onMouseEnter={playHover}
          onClick={playClick}
          aria-label="Go to browse"
        >
          NETFLIX
        </Link>

        <div className="nav-links">
          {content.links.map((link) => (
            <button
              key={link.label}
              type="button"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                navigate(link.to);
              }}
              className={`nav-link ${location.pathname === link.to ? "active" : ""}`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      <div className="nav-actions">
        <button
          type="button"
          className="nav-icon"
          onMouseEnter={playHover}
          onClick={playClick}
          aria-label="Search"
          title="Search"
        >
          <Search size={20} />
        </button>
        <span className="kids-link">Kids</span>
        <button
          type="button"
          className="nav-icon"
          onMouseEnter={playHover}
          onClick={playClick}
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={20} />
        </button>
        <button
          type="button"
          className="profile-chip"
          onMouseEnter={playHover}
          onClick={() => {
            playClick();
            navigate("/profiles");
          }}
          aria-label="Switch profile"
          title="Switch profile"
        >
          <img
            src={imageConfig.profile.avatar}
            alt={profile.name}
            onError={(event) => setImageFallback(event, defaultImageConfig.profile.avatar)}
          />
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
