import PageHero from "../components/PageHero";
import usePageMeta from "../hooks/usePageMeta";

export default function Przesyl() {
  usePageMeta(
    "Odszkodowania za przesył",
    "Wynagrodzenie za bezumowne korzystanie z gruntu i ustanowienie służebności przesyłu. Adwokat Michał Milasz, Kraków."
  );

  return (
    <>
      <PageHero title="Infrastruktura przesyłowa na Twoim gruncie" subtitle="Zadbaj o należne wynagrodzenie" />
      <main>
        <div className="page">
          <p>
            Przez wiele prywatnych posesji przebiegają linie energetyczne, gazociągi, wodociągi czy
            kable telekomunikacyjne. Choć infrastruktura ta jest niezbędna społecznie, dla właściciela
            działki stanowi realne obciążenie – obniża wartość nieruchomości, utrudnia zabudowę, a
            czasem wręcz uniemożliwia swobodne korzystanie z terenu. Wielu właścicieli nie jest
            świadomych, że za obecność tych urządzeń przysługuje im rekompensata finansowa. Moja
            Kancelaria skutecznie pomaga w wyegzekwowaniu należnych kwot od przedsiębiorstw
            przesyłowych (zakłady energetyczne, gazownie, wodociągi).
          </p>
          <div className="row">
            <div className="col">
              <h2 className="section-title">Wynagrodzenie za bezumowne korzystanie (za przeszłość)</h2>
              <p>
                Jeżeli urządzenia zostały posadowione na Państwa działce bez zgody lub bez ważnej decyzji
                administracyjnej, a przedsiębiorstwo nie płaciło czynszu dzierżawnego, mogą Państwo żądać
                pieniędzy za okres wsteczny. Pomagam w dochodzeniu <b>wynagrodzenia za bezumowne
                korzystanie z nieruchomości</b>, które zazwyczaj obejmuje okres do 10 lat wstecz (w
                niektórych przypadkach 6 lat).
              </p>
            </div>
            <div className="col">
              <h2 className="section-title">Ustanowienie służebności przesyłu (na przyszłość)</h2>
              <p>
                Drugim filarem moich działań jest uregulowanie stanu prawnego na przyszłość poprzez <b>ustanowienie służebności przesyłu</b>. Dążę do zawarcia umowy (lub uzyskania orzeczenia
                sądowego), na mocy której przedsiębiorca uzyskuje prawo dostępu do urządzeń, ale w
                zamian ma obowiązek wypłacić właścicielowi <b>odpowiednie wynagrodzenie</b> (jednorazowe
                lub okresowe). Kwota ta ma rekompensować trwale ograniczone prawo własności i obniżoną
                wartość rynkową działki.
              </p>
            </div>
          </div>
          <h2 className="section-title">Skuteczna walka z monopolem</h2>
          <p>
            Przedsiębiorstwa przesyłowe często odmawiają wypłat, powołując się na zasiedzenie
            służebności. Moja Kancelaria przeprowadza szczegółową analizę historyczno-prawną, by
            podważyć te twierdzenia. Współpracuję z rzeczoznawcami majątkowymi, aby precyzyjnie
            wyliczyć kwoty, o które warto walczyć. Reprezentuję Klientów w negocjacjach
            ugodowych oraz w sporach sądowych.
          </p>
          <p>
            Nie warto godzić się, by słupy czy rury na działce generowały straty. Zapraszam do kontaktu w celu analizy sprawy.
          </p>
        </div>
      </main>   
    </>
  );
}
