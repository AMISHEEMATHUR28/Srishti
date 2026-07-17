import HeroBanner from "../components/HeroBanner";
import Navbar from "../components/Navbar";
import Row from "../components/Row";
import contentConfig from "../config/contentConfig";
import { rows } from "../data/mock";

export default function Browse() {
  return (
    <main className="browse-screen">
      <Navbar />
      <HeroBanner />

      <section className="browse-rows" aria-label="Content rows">
        {rows.map((row) => (
          <Row key={row.title} title={row.title} items={row.items} />
        ))}
      </section>

      <footer className="site-footer">
        <p>{contentConfig.footer.mainText}</p>
        <p>{contentConfig.footer.copyright}</p>
      </footer>
    </main>
  );
}
