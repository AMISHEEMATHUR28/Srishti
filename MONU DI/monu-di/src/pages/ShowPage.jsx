import { Info, Play, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { defaultImageConfig } from "../config/imageConfig";
import { heroImages, posters, seasons, show } from "../data/mock";
import { playClick, playHover } from "../hooks/useSound";
import { setImageFallback } from "../utils/imageFallback";

export default function ShowPage() {
  const navigate = useNavigate();
  const featuredEpisode = seasons.at(-1).episodes.at(-1);

  return (
    <main className="show-screen">
      <Navbar />

      <section className="show-hero">
        <img
          src={heroImages[1] || heroImages[0]}
          alt=""
          className="show-backdrop"
          onError={(event) =>
            setImageFallback(
              event,
              defaultImageConfig.heroImages[1] || defaultImageConfig.heroImages[0],
            )
          }
        />

        <div className="show-layout">
          <div className="show-poster">
            <img
              src={posters[featuredEpisode.thumb]}
              alt={show.title}
              onError={(event) =>
                setImageFallback(
                  event,
                  defaultImageConfig.posters[
                    featuredEpisode.thumb % defaultImageConfig.posters.length
                  ],
                )
              }
            />
          </div>

          <div>
            <div className="section-kicker">
              <Info size={16} />
              Birthday Original
            </div>
            <h1 className="show-title">{show.logoText}</h1>
            <p className="show-tagline">{show.tagline}</p>

            <div className="meta-line">
              <span className="match">{show.match}% Match</span>
              <span>{show.year}</span>
              <span className="rating-pill">{show.maturity}</span>
              <span>{show.seasons} Seasons</span>
              <span className="quality-pill">HD</span>
            </div>

            <p className="show-description">{show.description}</p>

            <div className="action-row">
              <button
                type="button"
                className="nx-btn primary"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  navigate(`/watch/${featuredEpisode.id}`);
                }}
              >
                <Play size={22} fill="currentColor" />
                Play Finale
              </button>
              <button
                type="button"
                className="nx-btn ghost"
                onMouseEnter={playHover}
                onClick={playClick}
              >
                <Plus size={20} />
                My List
              </button>
            </div>

            <div className="show-facts">
              <div>
                <span className="fact-label">Cast</span>
                <span className="fact-value">{show.cast.join(", ")}</span>
              </div>
              <div>
                <span className="fact-label">Genres</span>
                <span className="fact-value">{show.genres.join(", ")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="seasons-panel" aria-label="Season episodes">
        <h2>Episodes</h2>
        <div className="season-grid">
          {seasons.map((season) => (
            <article className="season-card" key={season.number}>
              <div className="season-card-head" style={{ borderTopColor: season.color }}>
                <h3>
                  Season {season.number}: {season.title}
                </h3>
                <p>{season.subtitle}</p>
              </div>

              <div className="episode-list">
                {season.episodes.map((episode) => (
                  <button
                    type="button"
                    key={episode.id}
                    className="episode-row"
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      navigate(`/watch/${episode.id}`);
                    }}
                  >
                    <span className="episode-number">{episode.number}</span>
                    <span>
                      <span className="episode-title">{episode.title}</span>
                      <span className="episode-meta">
                        {episode.year} - {episode.duration}
                      </span>
                    </span>
                    <span className="icon-btn" aria-hidden="true">
                      <Play size={16} fill="currentColor" />
                    </span>
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
