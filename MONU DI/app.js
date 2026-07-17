import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Splash from "./pages/Splash";
import ProfileSelect from "./pages/ProfileSelect";
import Browse from "./pages/Browse";
import ShowPage from "./pages/ShowPage";
import Watch from "./pages/Watch";

function App() {
  useEffect(() => {
    document.title = "Netflix — Srishti";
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
