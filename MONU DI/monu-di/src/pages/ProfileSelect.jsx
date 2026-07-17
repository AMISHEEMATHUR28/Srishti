import { Sparkles, UserRound } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { defaultImageConfig, imageConfig } from "../config/imageConfig";
import contentConfig from "../config/contentConfig";
import { playClick, playHover } from "../hooks/useSound";
import { setImageFallback } from "../utils/imageFallback";

export default function ProfileSelect() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);
  const profile = contentConfig.profile;
  const content = contentConfig.profileSelect;

  const handleSelect = (index) => {
    playClick();
    setSelected(index);
    window.setTimeout(() => navigate("/browse"), 220);
  };

  return (
    <main className="profile-screen">
      <section className="profile-shell" aria-label="Profile selection">
        <div className="profile-brand">
          <div className="brand-word">NETFLIX</div>
          <h1 className="profile-title">{content.title}</h1>
          <p className="profile-subtitle">{content.subtitle}</p>
        </div>

        <div className="profile-grid">
          <button
            type="button"
            onClick={() => handleSelect(0)}
            onMouseEnter={playHover}
            className={`profile-card ${selected === 0 ? "selected" : ""}`}
          >
            <span className="profile-avatar-frame">
              <img
                src={imageConfig.profile.avatar}
                alt={profile.fullName}
                onError={(event) => setImageFallback(event, defaultImageConfig.profile.avatar)}
              />
            </span>
            <span className="profile-name">{profile.fullName}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect(1)}
            onMouseEnter={playHover}
            className={`profile-card ${selected === 1 ? "selected" : ""}`}
          >
            <span className="profile-avatar-frame">
              <UserRound size={92} strokeWidth={1.4} />
            </span>
            <span className="profile-name">Birthday Crew</span>
          </button>
        </div>

        <p className="profile-note">
          <Sparkles size={16} /> Season {profile.age} is now streaming.
        </p>
      </section>
    </main>
  );
}
