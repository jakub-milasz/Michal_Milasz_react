import { useState } from "react";

const EMAIL = "michal.milasz@adwokatura.pl";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

export default function Contact() {
  // idle | sending | sent | error
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json();
      if (!response.ok || String(data.success) !== "true") throw new Error(data.message);

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="contact" id="kontakt">
      <div className="wrap contact-grid">
        <div className="contact-info">
          <h2 className="block-title">Kontakt</h2>
          <p>Zapraszam do kontaktu oraz umówienia spotkania w Kancelarii.</p>
          <p className="contact-direct">
            <a href="tel:+48783273664">783 273 664</a><br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <div className="offices">
            <div>
              <h3>Kancelaria w Krakowie</h3>
              <p>ul. Jana Kasprowicza 12/4<br />31-523 Kraków</p>
            </div>
            <div>
              <h3>Filia Kancelarii</h3>
              <p>ul. Piłkarska 25<br />32-800 Brzesko (Bucze)</p>
            </div>
          </div>
        </div>
        <div>
          <h3 className="form-title">Formularz kontaktowy</h3>
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="_subject" value="Nowa wiadomość ze strony michalmilasz.pl" />
            <input type="hidden" name="_template" value="table" />
            {/* Honeypot: invisible to people, filled in by spam bots */}
            <input type="text" name="_honey" className="honeypot" tabIndex="-1" autoComplete="off" aria-hidden="true" />

            <div className="form-group">
              <div>
                <label htmlFor="fname">Imię</label>
                <input type="text" id="fname" name="fname" autoComplete="given-name" required />
              </div>
              <div>
                <label htmlFor="lname">Nazwisko</label>
                <input type="text" id="lname" name="lname" autoComplete="family-name" required />
              </div>
            </div>
            <div className="form-group">
              <div>
                <label htmlFor="phone">Numer telefonu</label>
                <input type="tel" id="phone" name="phone" pattern="[0-9+ ]+" autoComplete="tel" required />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" autoComplete="email" required />
              </div>
            </div>

            <label htmlFor="message">Wiadomość</label>
            <textarea id="message" name="message" required></textarea>
            <div className="acceptance">
              <input type="checkbox" id="consent" name="consent" value="tak" required />
              <label htmlFor="consent">Wyrażam zgodę na przetwarzanie moich danych osobowych (imię, nazwisko, e-mail, nr telefonu) przez Administratora w celu udzielenia odpowiedzi na moje zapytanie przesłane przez formularz kontaktowy. Zapoznałem/am się z <a href="/polityka-prywatnosci" target="_blank" rel="noopener noreferrer">Polityką Prywatności</a>.</label>
            </div>
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Wysyłanie..." : "Wyślij"}
            </button>
            <p className="form-status" role="status" aria-live="polite">
              {status === "sent" && "Dziękuję! Wiadomość została wysłana – odpowiem najszybciej, jak to możliwe."}
              {status === "error" && (
                <>Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz bezpośrednio na <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
