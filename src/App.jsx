import { useEffect, useRef } from 'react';

const products = [
  {
    tag: 'Fuer Kauer',
    title: 'Power-Knochen',
    text: 'Extrem widerstandsfaehig mit strukturierter Oberflaeche fuer Zahnreinigung.',
  },
  {
    tag: 'Fuer Zerrer',
    title: 'Rope-Ring',
    text: 'Verstaerkte Baumwollfasern fuer gemeinsame Zerrspiele mit sicherem Griff.',
  },
  {
    tag: 'Fuer Denker',
    title: 'Snack-Labyrinth',
    text: 'Intelligenzspielzeug mit variabler Schwierigkeit fuer mentale Auslastung.',
  },
];

const benefits = [
  'Gepruefte Qualitaet fuer verschiedene Beissstaerken',
  'Fair produziert und langlebig konzipiert',
  '30 Tage Rueckgabe ohne Risiko',
  'Persoenliche Beratung per Chat',
];

function App() {
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-5');
            entry.target.classList.add('animate-reveal');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const track = (idx) => (el) => {
    sectionRefs.current[idx] = el;
  };

  return (
    <div className="relative isolate">
      <div className="fixed -left-16 top-[12%] -z-10 h-60 w-60 rounded-full bg-[#ffaf8c]/60 blur-xl" />
      <div className="fixed -right-20 bottom-[14%] -z-10 h-72 w-72 rounded-full bg-[#9deee3]/55 blur-xl" />

      <header className="sticky top-0 z-20 border-b border-[#efddc4]/80 bg-bg/80 backdrop-blur-sm">
        <div className="mx-auto flex w-[min(1100px,92vw)] items-center justify-between gap-4 py-4">
          <a href="#" className="font-display text-3xl font-extrabold text-text">
            PfotenSpa
          </a>
          <nav className="hidden gap-5 text-sm font-semibold md:flex">
            <a href="#produkte" className="hover:text-accent">
              Spielzeuge
            </a>
            <a href="#vorteile" className="hover:text-accent">
              Vorteile
            </a>
            <a href="#kontakt" className="hover:text-accent">
              Kontakt
            </a>
          </nav>
          <button className="rounded-xl bg-gradient-to-br from-accent to-[#ff925e] px-4 py-2 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5">
            Jetzt shoppen
          </button>
        </div>
      </header>

      <main>
        <section ref={track(0)} className="opacity-0 translate-y-5 px-0 pb-12 pt-20">
          <div className="mx-auto grid w-[min(1100px,92vw)] items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-3 inline-block rounded-full bg-[#ffe2d4] px-3 py-1 text-sm font-bold text-[#a83a16]">
                Beliebt bei aktiven Hunden
              </p>
              <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
                Spielzeuge, die Kauen, Zerren und Toben wirklich aushalten.
              </h1>
              <p className="mt-4 max-w-[48ch] text-lg text-muted">
                Unsere Hundespielzeuge kombinieren sichere Materialien, robuste Naehte und spielerisches Design.
                Fuer mehr Bewegung, Auslastung und glueckliche Pfoten.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button className="rounded-xl bg-gradient-to-br from-accent to-[#ff925e] px-5 py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5">
                  Kollektion entdecken
                </button>
                <a href="#produkte" className="font-bold hover:text-accent">
                  Top-Seller ansehen
                </a>
              </div>
            </div>

            <aside className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
              <p className="text-muted">Kundenbewertung</p>
              <p className="my-1 text-5xl font-extrabold text-highlight">4.9/5</p>
              <p className="mb-4 text-muted">Basierend auf 2.100+ Bestellungen</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Ungiftige Materialien</li>
                <li>Maschinenwaschbar</li>
                <li>Versand in 24h</li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="produkte" ref={track(1)} className="opacity-0 translate-y-5 py-16">
          <div className="mx-auto w-[min(1100px,92vw)]">
            <h2 className="mb-6 font-display text-4xl sm:text-5xl">Unsere Bestseller</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {products.map((item) => (
                <article key={item.title} className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
                  <span className="inline-block rounded-full bg-[#c9f8f2] px-3 py-1 text-xs font-bold text-[#0a6e64]">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                  <p className="text-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="vorteile" ref={track(2)} className="opacity-0 translate-y-5 py-16">
          <div className="mx-auto grid w-[min(1100px,92vw)] gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-4 font-display text-4xl sm:text-5xl">Warum PfotenSpa?</h2>
              <p className="text-muted">
                Wir entwickeln Spielzeuge mit Hundetrainer:innen und testen sie in echten Alltagssituationen. Das
                Ergebnis: Produkte, die Spass machen und lange halten.
              </p>
            </div>
            <ul className="grid list-disc gap-3 pl-5">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="kontakt" ref={track(3)} className="opacity-0 translate-y-5 py-16">
          <div className="mx-auto w-[min(1100px,92vw)] text-center">
            <div className="rounded-2xl border border-border bg-gradient-to-r from-[#fff2dd] to-[#ffd6bf] px-5 py-10">
              <h2 className="font-display text-4xl sm:text-5xl">Bereit fuer mehr Spielspass?</h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted">
                Starte jetzt mit unserer Starter-Box fuer kleine bis grosse Fellnasen.
              </p>
              <button className="mt-6 rounded-xl bg-gradient-to-br from-accent to-[#ff925e] px-5 py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5">
                Starter-Box sichern
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="pb-8 pt-4">
        <div className="mx-auto flex w-[min(1100px,92vw)] flex-col justify-between gap-2 text-sm text-muted sm:flex-row">
          <p>© 2026 PfotenSpa</p>
          <p>Hergestellt fuer glueckliche Hunde in Deutschland</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
