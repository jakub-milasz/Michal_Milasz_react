import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import profilowe from "../img/profilowe.webp";

export default function Home() {
  usePageMeta(
    null,
    "Kancelaria Adwokacka Michał Milasz – Kraków i Brzesko. Prawo spadkowe, cywilne, gospodarcze, sprawy frankowe i kredytowe, odszkodowania za przesył, zwrot środków z OFE."
  );

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <h1>Adwokat<br />Michał Milasz</h1>
          <p className="hero-lead">
            Reprezentuję Klientów z pełnym zaangażowaniem, oferując kompleksową pomoc prawną.
          </p>
          <p className="hero-places">Kraków · Brzesko</p>
        </div>
      </header>
      <main>
        <div className="page">
          <div className="row">
            <div className="col">
              <h2 className="section-title">Moja misja</h2>
              <p>
                Dążę do zapewnienia swoim Klientom bezpieczeństwa prawnego oraz skutecznej reprezentacji. Działam z pełnym poszanowaniem etyki zawodowej, dbając o poufność i interesy każdej osoby, która powierza mi swoją sprawę.
              </p>
            </div>
            <div className="col">
              <h2 className="section-title">Dlaczego warto mi zaufać?</h2>
              <ul className="benefits-list">
                <li>Indywidualne podejście do Klienta</li>
                <li>Profesjonalizm i rzetelność</li>
                <li>Transparentność współpracy</li>
                <li>Skuteczność poparta doświadczeniem</li>
              </ul>
            </div>
          </div>
        </div>
        <section className="attorney">
          <div className="wrap attorney-grid">
            <img src={profilowe} alt="Adwokat Michał Milasz" width="600" height="800" loading="lazy" />
            <div>
              <h2 className="block-title">Michał Milasz</h2>
              <p>
                Jestem adwokatem i absolwentem prawa Uniwersytetu Jagiellońskiego. Moja praktyka koncentruje się wokół szeroko pojętego prawa cywilnego.
              </p>
              <ul className="credentials">
                <li>Studia podyplomowe na UJ z zakresu prawa umów</li>
                <li>London ICCA Training on Advocacy Skills by Hampel Method</li>
                <li>Akademia Prawa Gospodarczego kancelarii SPCG</li>
                <li>Od 5 lat nadzór merytoryczny nad działami prawnymi spółek kapitałowych</li>
              </ul>
              <Link className="text-link" to="/o-mnie">Wykształcenie i doświadczenie</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
