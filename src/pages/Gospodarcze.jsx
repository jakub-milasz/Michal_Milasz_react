import PageHero from "../components/PageHero";
import usePageMeta from "../hooks/usePageMeta";

export default function Gospodarcze() {
  usePageMeta(
    "Prawo gospodarcze",
    "Obsługa prawna firm: umowy, RODO, e-commerce, zakładanie działalności i reprezentacja w sporach gospodarczych. Adwokat Michał Milasz, Kraków."
  );

  return (
    <>
      <PageHero title="Kompleksowe wsparcie prawne dla biznesu" subtitle="Od startu po rozwój" />
      <main>
        <div className="page">
          <p>
            Prowadzenie firmy w gąszczu dynamicznie zmieniających się przepisów wymaga solidnego
            zaplecza merytorycznego. Moja Kancelaria od kilku lat jest zaufanym partnerem dla
            podmiotów gospodarczych, zapewniając bezpieczeństwo prawne i stabilność niezbędną do
            rozwoju przedsiębiorstwa. Oferuję kompleksową obsługę, dostosowaną zarówno do
            potrzeb doświadczonych firm, jak i osób dopiero wkraczających na rynek.
          </p>
          <div className="row">
            <div className="col">
              <h2 className="section-title">Bezpieczeństwo umów i dokumentacji (RODO, E-commerce)</h2>
              <p>
                Fundamentem mojej działalności jest doradztwo w zakresie bieżącego funkcjonowania
                firmy. Doskonale wiem, że dobrze skonstruowany kontrakt to podstawa udanej współpracy,
                dlatego przeprowadzam szczegółową <b>analizę zawieranych umów</b>, eliminując ryzyka i
                niekorzystne klauzule.
              </p>
              <p>
                Wspieram przedsiębiorców w spełnianiu wymogów formalnych – tworzę i wdrażam <b>regulaminy</b> świadczenia usług, <b>polityki prywatności</b> oraz pełną dokumentację z zakresu
                ochrony danych osobowych <b>(RODO)</b> i plików cookies. Gdy pojawiają się zatory płatnicze,
                działam stanowczo – zajmuję się skuteczną <b>windykacją należności</b> od nierzetelnych
                kontrahentów, dbając o płynność finansową swoich Klientów.
              </p>
            </div>
            <div className="col">
              <h2 className="section-title">Wsparcie na starcie – zakładanie działalności</h2>
              <p>
                Ze szczególną uwagą podchodzę do osób planujących założenie własnego biznesu.
                Pomagam podjąć kluczowe decyzje na samym początku drogi. Udzielam wsparcia
                merytorycznego przy wyborze <b>formy opodatkowania</b> najlepiej dopasowanej do specyfiki
                planowanej działalności. Analizuję możliwości optymalizacji kosztów, wskazując, kiedy
                warto skorzystać z preferencyjnych składek ZUS, takich jak <b>„ulga na start”</b> czy <b>„mały
                ZUS”</b>.
              </p>
              <p>
                Przeprowadzam Klienta przez proces formalny – pomagam we właściwym zgłoszeniu
                działalności w <b>CEIDG</b>, a w przypadku większych przedsięwzięć kompleksowo zajmuję
                się procedurą <b>zakładania i rejestracji spółek</b> prawa handlowego.
              </p>
            </div>
          </div>
          <h2 className="section-title">Reprezentacja sądowa</h2>
          <p>
            Jestem ze swoimi Klientami także w sytuacjach konfliktowych. Kiedy negocjacje nie
            przynoszą rezultatu, zapewniam profesjonalną <b>reprezentację firm w sporach sądowych</b>,
            broniąc interesów przedsiębiorstwa na każdym etapie postępowania.
          </p>
          <p>Zapraszam do kontaktu – powierz prawne aspekty swojego biznesu profesjonaliście.</p>
        </div>
      </main>
    </>
  );
}
