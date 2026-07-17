import { ChevronDown, ChevronLeft, ChevronRight, Play, Plus, ThumbsUp } from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { defaultImageConfig } from "../config/imageConfig";
import { allEpisodes, posters } from "../data/mock";
import { playClick, playHover } from "../hooks/useSound";
import { setImageFallback } from "../utils/imageFallback";

export default function Row({ title, items }) {
  const scrollerRef = useRef(null);
  const navigate = useNavigate();

  const scrollBy = (dir) => {
    playClick();
    if (!scrollerRef.current) return;

    scrollerRef.current.scrollBy({
      left: dir * scrollerRef.current.clientWidth * 0.86,
      behavior: "smooth",
    });
  };

  return (
    <section className="content-row" aria-label={title}>
      <h2 className="row-title">{title}</h2>

      <button
        type="button"
        className="row-nav-btn prev"
        onClick={() => scrollBy(-1)}
        aria-label={`Scroll ${title} left`}
      >
        <ChevronLeft size={28} />
      </button>
      <button
        type="button"
        className="row-nav-btn next"
        onClick={() => scrollBy(1)}
        aria-label={`Scroll ${title} right`}
      >
        <ChevronRight size={28} />
      </button>

      <div ref={scrollerRef} className="row-viewport no-scrollbar">
        {items.map((posterIdx, index) => {
          const episode = allEpisodes[(posterIdx + index) % allEpisodes.length];
          const poster = posters[posterIdx % posters.length];

          return (
            <article key={`${title}-${episode.id}-${index}`} className="row-card-shell">
              <div className="nx-card" onMouseEnter={playHover}>
                <button
                  type="button"
                  className="row-card-button"
                  onClick={() => {
                    playClick();
                    navigate("/show");
                  }}
                >
                  <div className="row-card-media">
                    <img
                      src={poster}
                      alt={episode.title}
                      onError={(event) =>
                        setImageFallback(
                          event,
                          defaultImageConfig.posters[posterIdx % defaultImageConfig.posters.length],
                        )
                      }
                    />
                  </div>
                </button>

                <div className="row-card-body">
                  <div className="row-card-controls">
                    <button
                      type="button"
                      className="card-control play"
                      onClick={() => {
                        playClick();
                        navigate(`/watch/${episode.id}`);
                      }}
                      aria-label={`Play ${episode.title}`}
                      title={`Play ${episode.title}`}
                    >
                      <Play size={14} fill="currentColor" />
                    </button>
                    <button
                      type="button"
                      className="card-control"
                      onClick={playClick}
                      aria-label="Add to list"
                      title="Add to list"
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      type="button"
                      className="card-control"
                      onClick={playClick}
                      aria-label="Like"
                      title="Like"
                    >
                      <ThumbsUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="card-control more"
                      onClick={() => {
                        playClick();
                        navigate("/show");
                      }}
                      aria-label="More details"
                      title="More details"
                    >
                      <ChevronDown size={14} />
                    </button>
                  </div>

                  <div className="row-card-title">{episode.title}</div>
                  <div className="meta-line">
                    <span className="match">98% Match</span>
                    <span className="quality-pill">HD</span>
                    <span>S{episode.seasonNumber}:E{episode.number}</span>
                  </div>
                  <p className="row-card-synopsis">{episode.synopsis}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
