import { ArrowDown, ArrowUpRight } from "lucide-react";

const navigation = [
  { href: "#a-propos", label: "À propos" },
  { href: "#projets", label: "Projets" },
  { href: "#contact", label: "Contact" },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 px-5 backdrop-blur-xl sm:px-8">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between"
        >
          <a
            aria-label="Accueil — Dago Dadie Yves César"
            className="group flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href="#accueil"
          >
            <span className="grid size-9 place-items-center rounded-full border border-accent/40 bg-accent/10 text-xs font-bold tracking-tight text-accent transition-colors group-hover:bg-accent/20">
              DD
            </span>
            <span className="hidden text-sm font-medium text-foreground/80 sm:inline">
              Dago Dadie
            </span>
          </a>
          <div className="flex items-center gap-1 sm:gap-2">
            {navigation.map(({ href, label }) => (
              <a
                key={href}
                className="rounded-full px-3 py-2 text-sm text-foreground/65 transition-colors hover:bg-white/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4"
                href={href}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <section
        aria-labelledby="hero-title"
        className="hero-grid relative isolate flex min-h-[calc(100svh-4.5rem)] items-center px-6 py-20 sm:px-10 lg:px-12"
        id="accueil"
      >
        <div aria-hidden="true" className="hero-glow" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="hero-copy relative z-10">
            <p className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent sm:text-sm">
              <span className="size-2 animate-pulse rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" />
              Portfolio personnel
            </p>
            <h1
              className="max-w-3xl text-[clamp(3.2rem,9vw,7.25rem)] font-semibold leading-[0.96] tracking-[-0.075em]"
              id="hero-title"
            >
              Dago Dadie
              <span className="mt-2 block bg-gradient-to-r from-accent via-[#87c5ff] to-foreground bg-clip-text text-transparent">
                Yves César<span className="text-accent">.</span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/65 sm:text-xl">
              Développeur d’applications junior
              <span className="mx-2 text-accent">/</span>
              Étudiant en BTS IDA
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-sm font-semibold text-background shadow-[0_8px_30px_-12px_var(--accent)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_38px_-10px_var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                href="#projets"
              >
                Découvrir mes projets
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                className="inline-flex min-h-12 items-center rounded-full border border-white/15 px-6 text-sm font-medium text-foreground/75 transition duration-300 hover:border-accent/60 hover:bg-accent/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                href="#contact"
              >
                Me contacter
              </a>
            </div>
            <a
              className="mt-16 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground/40 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href="#a-propos"
            >
              Faire défiler
              <ArrowDown aria-hidden="true" className="size-4 animate-bounce" />
            </a>
          </div>

          <div aria-hidden="true" className="hero-art relative mx-auto aspect-square w-full max-w-[30rem]">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-orbit hero-orbit-three" />
            <div className="hero-monogram">
              <span>DD</span>
              <span className="hero-monogram-dot">.</span>
            </div>
            <div className="hero-caption hero-caption-top">
              <span className="hero-caption-line" />
              <span>CRÉER · APPRENDRE · ÉVOLUER</span>
            </div>
            <div className="hero-caption hero-caption-bottom">
              <span className="hero-caption-coordinate">BTS IDA</span>
              <span className="hero-caption-line" />
              <span>CÔTE D’IVOIRE</span>
            </div>
          </div>
        </div>
        <span aria-hidden="true" className="hero-index">
          01 <span /> 03
        </span>
      </section>

      <section
        aria-labelledby="about-title"
        className="section-shell border-t border-white/[0.06] px-6 py-28 sm:px-10 lg:px-12 lg:py-36"
        id="a-propos"
      >
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">01 / PRÉSENTATION</p>
            <h2 className="section-title" id="about-title">
              À propos<span className="text-accent">.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-foreground/55 sm:text-lg">
            Étudiant en BTS IDA en Côte d’Ivoire, je me forme au développement
            d’applications et construis mon parcours pas à pas.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="projects-title"
        className="section-shell border-y border-white/[0.06] bg-surface/55 px-6 py-28 sm:px-10 lg:px-12 lg:py-36"
        id="projets"
      >
        <div className="mx-auto max-w-6xl">
          <p className="section-kicker">02 / SÉLECTION</p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="section-title" id="projects-title">
              Projets<span className="text-accent">.</span>
            </h2>
            <p className="max-w-sm pb-2 text-sm leading-6 text-foreground/50 sm:text-base">
              Un aperçu de mon apprentissage et des choses que je construis.
            </p>
          </div>
          <div className="project-placeholder mt-12 flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 px-6 text-center">
            <span className="mb-5 grid size-12 place-items-center rounded-2xl border border-accent/25 bg-accent/5 font-mono text-sm text-accent">
              &lt;/&gt;
            </span>
            <p className="text-lg font-medium">Les projets arrivent bientôt</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-foreground/45">
              Cette sélection sera enrichie au fil de mes réalisations.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-title"
        className="section-shell relative overflow-hidden px-6 py-28 sm:px-10 lg:px-12 lg:py-36"
        id="contact"
      >
        <div aria-hidden="true" className="contact-glow" />
        <div className="relative mx-auto max-w-6xl">
          <p className="section-kicker">03 / ÉCHANGEONS</p>
          <h2 className="section-title" id="contact-title">
            Contact<span className="text-accent">.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-foreground/55 sm:text-lg">
            Une question ou une idée de projet ? Les informations pour me joindre
            seront bientôt disponibles ici.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] px-6 py-6 sm:px-10 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-foreground/40">
          <span>© 2026 Dago Dadie Yves César</span>
          <a className="transition-colors hover:text-accent" href="#accueil">
            Retour en haut ↑
          </a>
        </div>
      </footer>
    </main>
  );
}