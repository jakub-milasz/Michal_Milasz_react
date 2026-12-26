import PageHero from "../components/PageHero";
import usePageMeta from "../hooks/usePageMeta";

export default function Cywilne() {
  usePageMeta(
    "Prawo cywilne",
    "Nieruchomości, zasiedzenie, prawa konsumenta, rozwody, odszkodowania, zadośćuczynienia i ochrona dóbr osobistych. Adwokat Michał Milasz, Kraków."
  );

  return (
    <>
      <PageHero title="Prawo Cywilne" subtitle="Wszechstronna pomoc w sprawach codziennych i majątkowych" />
      <main>
        <div className="page">
          <p>
            Prawo cywilne to najszersza dziedzina prawa, regulująca relacje, z  którymi stykamy się
            każdego dnia – od życia rodzinnego, przez sprawy własnościowe, aż po sytuacje kryzysowe
            wymagające naprawienia szkody. Poza szczególnie ważnymi dla mnie obszarami prawa
            cywilnego takimi jak: prawo spadkowe, bankowe czy gospodarcze, zapewniam
            profesjonalne wsparcie prawne także w innych kluczowych obszarach, reprezentując
            Klientów zarówno na etapie przedsądowym, jak i na sali rozpraw.
          </p>
          <div className="row">
            <div className="col">
              <h2 className="section-title">Nieruchomości i prawa konsumenta</h2>
              <p>
                Ważnym filarem mojej działalności jest <b>prawo nieruchomości</b>. Pomagam uregulować
                skomplikowane stany prawne gruntów i budynków. Prowadzę postępowania o <b>zasiedzenie</b>, pozwalające usankcjonować wieloletnie posiadanie nieruchomości, oraz sprawy
                o <b>rozgraniczenie</b>, gdy przebieg granic działki jest sporny.
              </p>
              <p>
                Stoję również na straży praw słabszych uczestników rynku. W ramach <b>prawa konsumenckiego</b> doradzam w sporach z nieuczciwymi sprzedawcami i usługodawcami,
                analizując umowy pod kątem klauzul niedozwolonych i dochodząc roszczeń z tytułu rękojmi
                czy gwarancji.
              </p>
            </div>
            <div className="col">
              <h2 className="section-title">Rodzina, odszkodowania i dobra osobiste</h2>
              <p>
                Rozumiem, jak delikatnej materii dotyka <b>prawo rodzinne</b>. Z empatią i dyskrecją
                przeprowadzam Klientów przez sprawy o <b>rozwód</b>, dążąc do zabezpieczenia ich interesów
                majątkowych i osobistych. Pomagam uregulować kwestie <b>władzy rodzicielskiej</b> oraz
                ustalić lub zmienić zasady <b>kontaktów z dzieckiem</b>, zawsze mając na uwadze dobro
                małoletnich.
              </p>
              <p>
                Skutecznie walczę także o rekompensatę za doznane krzywdy. Prowadzę sprawy o
                wypłatę <b>odszkodowania</b> (za szkody majątkowe) i <b>zadośćuczynienia</b> (za krzywdy
                niemajątkowe, np. błędy w sztuce lekarskiej, wypadki). Ponadto, w dobie powszechnego
                przepływu informacji, zapewniam wsparcie w zakresie <b>ochrony dóbr osobistych</b>, reagując
                na naruszenia dobrego imienia, czci czy prywatności.
              </p>
            </div>
          </div>
          <p>
            Zapraszam do kontaktu w celu omówienia Państwa sprawy.
          </p>
        </div>
      </main>
    </>
  );
}
