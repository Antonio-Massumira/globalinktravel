import Link from "next/link";

export const navigation = [
  { href: "/", label: "Início" },
  { href: "/servicos/", label: "Serviços" },
  { href: "/destinos/", label: "Destinos" },
  { href: "/sobre/", label: "Sobre nós" },
  { href: "/contactos/", label: "Contactos" },
];

export function Brand({ light = false }) {
  return (
    <Link aria-label="Global Link Travel — página inicial" className="flex items-center gap-2.5" href="/">
      <svg aria-hidden="true" className="h-11 w-11 shrink-0" fill="none" viewBox="0 0 48 48">
        <path d="M7 28c.5 8.6 7.5 14 16.8 12.6 8.3-1.2 14.4-7.5 15.3-15.7" stroke="#0478fc" strokeLinecap="round" strokeWidth="4" />
        <path d="M9 29c9.2 1.6 21.3-5.8 31-20" stroke="#0478fc" strokeLinecap="round" strokeWidth="4" />
        <path d="m34.3 7.8 8.1-1.1-2.3 8-2.1-3.1-3.7 2.4-2.2-3.3 3.8-2.4-1.6-.5Z" fill="#0478fc" />
        <path d="M10.3 21.5a15 15 0 0 1 11-11.1" stroke="#ffc000" strokeLinecap="round" strokeWidth="3.5" />
        <path d="M17 33.3c5.8 3.8 13.7 2.5 17.7-3" stroke="#0478fc" strokeLinecap="round" strokeWidth="3.5" />
      </svg>
      <span className="leading-none">
        <span className={`block text-[15px] font-black tracking-[0.08em] ${light ? "text-white" : "text-brand-ink"}`}>GLOBAL LINK</span>
        <span className="mt-1 block text-[10px] font-bold tracking-[0.28em] text-brand-blue">TRAVEL &amp; SERVIÇOS</span>
      </span>
    </Link>
  );
}

export function Icon({ name, className = "h-6 w-6" }) {
  const paths = {
    plane: <><path d="m2 16 20-8-7 14-3-7-10 1Z" /><path d="m12 15 4-4" /></>,
    bed: <><path d="M3 19V5" /><path d="M3 15h18v4" /><path d="M5 10h14a2 2 0 0 1 2 2v3H3v-3a2 2 0 0 1 2-2Z" /><path d="M7 10V7h4v3" /></>,
    passport: <><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="11" r="3" /><path d="M8 17h8" /></>,
    car: <><path d="m5 11 2-5h10l2 5" /><path d="M3 11h18v7H3z" /><circle cx="7" cy="18" r="1" /><circle cx="17" cy="18" r="1" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    compass: <><circle cx="12" cy="12" r="10" /><path d="m16.2 7.8-2.4 6-6 2.4 2.4-6 6-2.4Z" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></>,
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  };
  return (
    <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      {paths[name] ?? paths.check}
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <Brand />
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link className="text-sm font-semibold text-slate-600 transition hover:text-brand-blue" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="hidden rounded-full bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 md:inline-flex" href="https://wa.me/258863428008">
          Fale connosco
        </a>
        <details className="relative md:hidden">
          <summary aria-label="Abrir menu" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full bg-brand-mist text-brand-ink">
            <span className="text-2xl leading-none" aria-hidden="true">☰</span>
          </summary>
          <nav aria-label="Navegação móvel" className="absolute right-0 top-14 flex w-56 flex-col gap-1 rounded-2xl border border-slate-100 bg-white p-3 shadow-card">
            {navigation.map((item) => (
              <Link className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-brand-mist hover:text-brand-blue" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Brand light />
          <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/75">
            Ligamos pessoas a lugares e experiências, com confiança, atenção e excelência em cada viagem.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-brand-gold">Explore</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {navigation.map((item) => (
              <Link className="text-sm text-blue-100/75 transition hover:text-white" href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-brand-gold">Contacte-nos</h2>
          <a className="mt-4 block text-sm text-blue-100/75 hover:text-white" href="tel:+258863428008">+258 86 342 8008</a>
          <p className="mt-2 text-sm leading-6 text-blue-100/75">Maxaquene, Rua da Resistência, n.º 743<br />Maputo, Moçambique</p>
          <a className="mt-4 inline-flex rounded-full border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white/10" href="https://wa.me/258863428008">WhatsApp</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-blue-100/55">
          © {new Date().getFullYear()} Global Link Travel &amp; Serviços. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-hero px-5 py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-blue-50/85 md:text-lg">{description}</p>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black leading-tight text-brand-ink md:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>}
    </div>
  );
}
