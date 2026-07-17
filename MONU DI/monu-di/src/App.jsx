import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Splash from "./pages/Splash";
import ProfileSelect from "./pages/ProfileSelect";
import Browse from "./pages/Browse";
import ShowPage from "./pages/ShowPage";
import Watch from "./pages/Watch";

function App() {
  useEffect(() => {
    document.title = "Srishti - Birthday Stream";
  }, []);

  useEffect(() => {
    const shouldReload = (key) => key === "contentConfig" || key === "imageConfig";
    const reloadForAdminChange = () => window.location.reload();

    const onStorage = (event) => {
      if (shouldReload(event.key)) {
        reloadForAdminChange();
      }
    };

    window.addEventListener("storage", onStorage);

    let channel;
    if ("BroadcastChannel" in window) {
      channel = new BroadcastChannel("srishti-admin-config");
      channel.addEventListener("message", (event) => {
        if (shouldReload(event.data?.key)) {
          reloadForAdminChange();
        }
      });
    }

    return () => {
      window.removeEventListener("storage", onStorage);
      channel?.close();
    };
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/profiles" element={<ProfileSelect />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/show" element={<ShowPage />} />
          <Route path="/watch/:episodeId" element={<Watch />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
