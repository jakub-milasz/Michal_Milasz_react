import PageHero from "../components/PageHero";
import usePageMeta from "../hooks/usePageMeta";

export default function Spadek() {
  usePageMeta(
    "Prawo spadkowe",
    "Stwierdzenie nabycia spadku, odrzucenie spadku, zachowek, dział spadku, testamenty. Adwokat Michał Milasz, Kraków."
  );

  return (
    <>
      <PageHero title="Sprawy spadkowe" subtitle="Bezpieczeństwo prawne i wsparcie w trudnym czasie" />
      <main>
        <div className="page">
          <p>
            Śmierć bliskiej osoby to zawsze trudne doświadczenie. Niestety, jest to również moment, w
            którym konieczne staje się dopełnienie wielu formalności prawnych. Przepisy prawa
            spadkowego bywają skomplikowane, a emocje towarzyszące sprawom rodzinnym często
            utrudniają racjonalne decyzje. Moja Kancelaria oferuje kompleksową pomoc prawną,
            przejmując na siebie ciężar prowadzenia spraw urzędowych i sądowych, co pozwala
            Klientom skupić się na tym, co najważniejsze.
          </p>
          <div className="row">
            <div className="col">
              <h2 className="section-title">Uporządkowanie spraw po zmarłym</h2>
              <p>
                Pomagam w podstawowych procedurach związanych z potwierdzeniem praw do spadku.
                Reprezentuję Klientów w postępowaniach o <b>stwierdzenie nabycia spadku</b> przed sądem
                oraz asystuję przy uzyskiwaniu notarialnego <b>aktu poświadczenia dziedziczenia</b>.
              </p>
              <p>
                Kluczowym aspektem mojej pracy jest dbałość o bezpieczeństwo finansowe spadkobierców.
                Doradzam, w jakiej formie przyjąć spadek (wprost czy z dobrodziejstwem inwentarza), a w
                przypadku zadłużenia zmarłego – pomagam w terminowym <b>odrzuceniu spadku</b>, chroniąc
                majątek prywatny Klienta przed wierzycielami.
              </p>
            </div>
            <div className="col">
              <h2 className="section-title">Zachowek i dział spadku</h2>
              <p>
                Wiele spraw spadkowych wiąże się z konfliktami rodzinnymi. Specjalizuję się w
                dochodzeniu roszczeń o <b>zachowek</b> – instytucji chroniącej bliskich pominiętych w
                testamencie. Obliczam wysokość należnego świadczenia i skutecznie egzekwuję je od
                spadkobierców testamentowych. Równie często prowadzę sprawy o <b>dział spadku</b>. Kiedy
                współwłaściciele nie mogą dojść do porozumienia co do podziału majątku (nieruchomości,
                oszczędności), dążę do wypracowania ugody lub reprezentuję interesy Klienta w
                sądzie, walcząc o sprawiedliwe rozliczenie nakładów i podział aktywów.
              </p>
            </div>
          </div>
          <h2 className="section-title">Testamenty i planowanie spadkowe</h2>
          <p>
            Działam również prewencyjnie. Doradzam, jak sporządzić ważny i skuteczny <b>testament</b>,
            w tym testament z zapisami windykacyjnymi czy wydziedziczeniem, aby wola spadkodawcy
            została w przyszłości w pełni uszanowana.
          </p>
          <p>
            Zapraszam do kontaktu. Gwarantuję dyskrecję, taktowne podejście i pełne zaangażowanie w każdą powierzoną sprawę.
          </p>
        </div>
      </main>
    </>
  );
}
