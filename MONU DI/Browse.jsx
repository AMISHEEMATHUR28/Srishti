import React from "react";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import Row from "../components/Row";
import { rows } from "../mock/mock";

export default function Browse() {
  return (
    <div className="min-h-screen bg-[#141414] pb-20">
      <Navbar />
      <HeroBanner />
      <div className="-mt-20 md:-mt-28 relative z-10">
        {rows.map((r) => (
          <Row key={r.title} title={r.title} items={r.items} />
        ))}
      </div>

      <footer className="mt-16 px-4 md:px-14 text-white/40 text-xs md:text-sm">
        <p className="mb-2">Made with lots of love ❤ for Srishti Mathur — Season 27 premieres now.</p>
        <p>© A Sibling Production. All giggles reserved.</p>
      </footer>
    </div>
  );
}
