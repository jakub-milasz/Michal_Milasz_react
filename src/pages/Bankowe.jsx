import PageHero from "../components/PageHero";
import usePageMeta from "../hooks/usePageMeta";

export default function Bankowe() {
  usePageMeta(
    "Kredyty frankowe, pożyczki i nakazy zapłaty",
    "Sprawy frankowe (kredyty czynne i spłacone), klauzule abuzywne w pożyczkach i kredytach konsumenckich, sprzeciw od nakazu zapłaty. Adwokat Michał Milasz, Kraków."
  );

  return (
    <>
      <PageHero title="Spory z bankami i ochrona dłużników" subtitle="Odzyskaj pieniądze i spokój" />
      <main>
        <div className="page">
          <p>
            Relacje na linii kredytobiorca–bank czy kredytobiorca–firma pożyczkowa rzadko są
            równorzędne. Instytucje finansowe często wykorzystują swoją pozycję, stosując w umowach
            zapisy niezgodne z prawem. Moja Kancelaria skutecznie przywraca równowagę,
            reprezentując interesy kredytobiorców w sporach dotyczących kredytów konsumenckich
            złotówkowych, jak i waloryzowanych do waluty obcej.
          </p>
          <div className="row">
            <div className="col">
              <h2 className="section-title">Kredyty „frankowe” – aktywne i spłacone</h2>
              <p>
                Głównym filarem mojej praktyki jest pomoc tzw. „frankowiczom”. Prowadzę sprawy
                dotyczące kredytów waloryzowanych do waluty obcej, dążąc do unieważnienia wadliwych
                umów zawierających klauzule niedozwolone. Co istotne, pomoc prawną oferuję nie tylko
                posiadaczom <b>czynnych kredytów</b>, ale także osobom, które swoje zobowiązanie już <b>całkowicie spłaciły</b> (zamknęły kredyt). W obu przypadkach walczę o zwrot nienależnie
                pobranych przez bank środków i definitywne uwolnienie Klienta od toksycznego produktu
                finansowego.
              </p>
            </div>
            <div className="col">
              <h2 className="section-title">Pożyczki i kredyty konsumenckie</h2>
              <p>
                Analizuję również umowy kredytów gotówkowych i tzw. „chwilówek” pod kątem <b>klauzul abuzywnych</b>. Często zdarza się, że pożyczkodawcy naliczają rażąco wygórowane <b>prowizje</b> oraz inne pozaodsetkowe koszty kredytu, drastycznie zawyżając rzeczywiste
                zadłużenie. W&nbsp;takich sytuacjach dążę do odzyskania nadpłaconych kwot.
              </p>
              <h2 className="section-title">Nakaz zapłaty – skuteczna obrona</h2>
              <p>
                Otrzymanie sądowego <b>nakazu zapłaty</b> wymaga natychmiastowej reakcji, bowiem termin
                wynosi zazwyczaj tylko 14 dni. Zapewniam profesjonalną ochronę procesową osobom
                pozwanym przez banki, firmy pożyczkowe i fundusze sekurytyzacyjne. Terminowo wnoszę
                sprzeciwy, podważając zasadność roszczeń lub wysokość długu, co pozwala zablokować
                egzekucję komorniczą i obronić majątek dłużnika.
              </p>
            </div>
          </div>
          <p>
            Zapraszam do kontaktu w celu bezpłatnej wstępnej analizy Państwa umowy lub otrzymanego nakazu zapłaty.
          </p>
        </div>
      </main>
    </>
  );
}
