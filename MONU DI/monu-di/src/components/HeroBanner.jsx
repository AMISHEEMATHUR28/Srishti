import { Info, Play, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { defaultImageConfig } from "../config/imageConfig";
import { heroImages } from "../data/mock";
import contentConfig from "../config/contentConfig";
import { playClick, playHover } from "../hooks/useSound";
import { setImageFallback } from "../utils/imageFallback";

export default function HeroBanner() {
  const navigate = useNavigate();
  const img = heroImages[0];
  const content = contentConfig.heroBanner;

  return (
    <section className="hero-banner" aria-label="Featured title">
      <img
        src={img}
        alt=""
        className="hero-image"
        onError={(event) => setImageFallback(event, defaultImageConfig.heroImages[0])}
      />
      <div className="hero-gradient" />
      <div className="hero-bottom" />

      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="n-badge">N</span>
            <span>{content.badge}</span>
          </div>
          <h1 className="hero-title">{content.title}</h1>
          <p className="hero-tagline">{content.tagline}</p>

          <div className="meta-line">
            <span className="match">{content.matchPercentage}% Match</span>
            <span>{content.year}</span>
            <span className="rating-pill">{content.maturityRating}</span>
            <span>{content.seasons} Seasons</span>
            <span className="quality-pill">HD</span>
          </div>

          <p className="hero-description">{content.description}</p>

          <div className="action-row">
            <button
              type="button"
              className="nx-btn primary"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                navigate("/watch/s4e4");
              }}
            >
              <Play size={22} fill="currentColor" />
              {content.playButtonText}
            </button>
            <button
              type="button"
              className="nx-btn secondary"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                navigate("/show");
              }}
            >
              <Info size={22} />
              {content.infoButtonText}
            </button>
            <button
              type="button"
              className="icon-btn"
              onMouseEnter={playHover}
              onClick={playClick}
              aria-label={content.addButtonText}
              title={content.addButtonText}
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="hero-rating-rail">{content.maturityRating}</div>
    </section>
  );
}
