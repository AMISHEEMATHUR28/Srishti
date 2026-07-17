import { ArrowLeft, Captions, Maximize, Play, Volume2 } from "lucide-react";
import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { defaultImageConfig } from "../config/imageConfig";
import { allEpisodes, posters, show } from "../data/mock";
import { playClick, playHover } from "../hooks/useSound";
import { setImageFallback } from "../utils/imageFallback";

export default function Watch() {
  const navigate = useNavigate();
  const { episodeId } = useParams();

  const episode = useMemo(
    () => allEpisodes.find((item) => item.id === episodeId) || allEpisodes.at(-1),
    [episodeId],
  );

  const upNext = useMemo(
    () => allEpisodes.filter((item) => item.id !== episode.id).slice(0, 4),
    [episode.id],
  );

  const poster = posters[episode.thumb % posters.length];

  return (
    <main className="watch-screen">
      <section className="watch-stage" aria-label={`Watching ${episode.title}`}>
        <div className="watch-topbar">
          <button
            type="button"
            className="watch-back"
            onMouseEnter={playHover}
            onClick={() => {
              playClick();
              navigate(-1);
            }}
          >
            <ArrowLeft size={24} />
            Back
          </button>
          <div className="watch-brand">NETFLIX</div>
        </div>

        <div className="player-area">
          <div className="player-frame">
            <img
              src={poster}
              alt={episode.title}
              onError={(event) =>
                setImageFallback(
                  event,
                  defaultImageConfig.posters[episode.thumb % defaultImageConfig.posters.length],
                )
              }
            />

            <div className="playback-panel">
              <div className="episode-eyebrow">
                {show.title} - Season {episode.seasonNumber}, Episode {episode.number}
              </div>
              <h1 className="watch-title">{episode.title}</h1>
              <p className="watch-synopsis">{episode.synopsis}</p>

              <div className="progress-track" aria-label="Playback progress">
                <div className="progress-fill" />
              </div>

              <div className="player-controls">
                <button
                  type="button"
                  className="icon-btn player-control"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  aria-label="Play"
                  title="Play"
                >
                  <Play size={20} fill="currentColor" />
                </button>
                <button
                  type="button"
                  className="icon-btn player-control"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  aria-label="Volume"
                  title="Volume"
                >
                  <Volume2 size={20} />
                </button>
                <button
                  type="button"
                  className="icon-btn player-control"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  aria-label="Captions"
                  title="Captions"
                >
                  <Captions size={20} />
                </button>
                <button
                  type="button"
                  className="icon-btn player-control"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  aria-label="Fullscreen"
                  title="Fullscreen"
                >
                  <Maximize size={20} />
                </button>
                <span className="player-time">27:00 / {episode.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="watch-details" aria-label="Episode details">
        <article className="watch-info-card">
          <h2>{episode.seasonTitle}</h2>
          <p>
            {episode.year} release. Rated {show.maturity}. Featuring {show.cast.join(", ")}.
            This chapter sits inside the lovingly fictionalized life story of Srishti Mathur.
          </p>
        </article>

        <aside className="up-next-card">
          <h2>Up Next</h2>
          <div className="up-next-list">
            {upNext.map((item) => (
              <button
                type="button"
                key={item.id}
                className="up-next-item"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  navigate(`/watch/${item.id}`);
                }}
              >
                <img
                  src={posters[item.thumb % posters.length]}
                  alt=""
                  onError={(event) =>
                    setImageFallback(
                      event,
                      defaultImageConfig.posters[item.thumb % defaultImageConfig.posters.length],
                    )
                  }
                />
                <span>
                  <span className="up-next-title">{item.title}</span>
                  <span className="up-next-meta">
                    S{item.seasonNumber}:E{item.number} - {item.duration}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
