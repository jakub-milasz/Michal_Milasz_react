import usePageMeta from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta(
    null,
    "Kancelaria Adwokacka Michał Milasz – Kraków i Brzesko. Prawo spadkowe, cywilne, gospodarcze, sprawy frankowe i kredytowe, odszkodowania za przesył, zwrot środków z OFE."
  );

  return (
    <main>
      <div className="strona-glowna">
        <div className="row">
          <div className="col">
            <h2 className="header-with-line"><span>Nasza misja</span></h2>
            <p>
              Dążymy do zapewnienia naszym Klientom bezpieczeństwa prawnego oraz skutecznej reprezentacji. Działamy z pełnym poszanowaniem etyki zawodowej, dbając o poufność i interesy każdej osoby, która powierza nam swoją sprawę.
            </p>
          </div>
          <div className="col">
            <h2 className="header-with-line"><span>Dlaczego warto nam zaufać?</span></h2>
            <ul className="benefits-list">
              <li>Indywidualne podejście do Klienta</li>
              <li>Profesjonalizm i rzetelność</li>
              <li>Transparentność współpracy</li>
              <li>Skuteczność poparta doświadczeniem</li>
            </ul>
          </div>
        </div>
        <p className="bottom-text">
          <b>Zapraszamy do kontaktu oraz umówienia spotkania w Kancelarii.</b><br />
          Zaufaj prawnikowi, który stawia Twoje interesy na pierwszym miejscu.
        </p>
      </div>
    </main>
  );
}
