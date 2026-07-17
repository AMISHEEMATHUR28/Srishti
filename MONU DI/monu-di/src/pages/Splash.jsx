import { useState } from "react";
import { useNavigate } from "react-router-dom";
import contentConfig from "../config/contentConfig";
import { playTaDum } from "../hooks/useSound";

export default function Splash() {
  const navigate = useNavigate();
  const [started, setStarted] = useState(false);
  const content = contentConfig.splash;

  const startPremiere = () => {
    if (started) return;

    setStarted(true);
    playTaDum();
    window.setTimeout(() => navigate("/profiles"), 1600);
  };

  return (
    <main className="splash-screen" onClick={startPremiere}>
      {!started && (
        <div className="splash-content">
          <div className="netflix-word">{content.title}</div>
          <p className="splash-copy">{content.subtitle}</p>
          <button
            type="button"
            className="nx-btn splash-button"
            onClick={(event) => {
              event.stopPropagation();
              startPremiere();
            }}
          >
            {content.clickToStart}
          </button>
        </div>
      )}

      {started && <div className="splash-mark">N</div>}
    </main>
  );
}
