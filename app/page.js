import Link from "next/link";
import { Icon, SectionHeading } from "../components/site";

const services = [
  { icon: "plane", title: "Viagens e bilhetes", text: "Reservas e emissão de bilhetes aéreos, com apoio para planear cada etapa." },
  { icon: "bed", title: "Hotéis e estadias", text: "Encontre alojamento adequado ao seu destino, estilo e orçamento." },
  { icon: "passport", title: "Vistos e documentação", text: "Assistência na preparação do processo e na obtenção de vistos." },
  { icon: "car", title: "Transfers e viaturas", text: "Transfers e aluguer de viaturas para uma viagem mais simples." },
];

const values = ["Profissionalismo", "Integridade", "Compromisso", "Excelência", "Inovação", "Confiança", "Pontualidade", "Satisfação do cliente"];

export default function HomePage() {
  return (
    <>
      <section className="hero-photo relative flex min-h-[620px] items-center px-5 py-20 text-white md:min-h-[690px]">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand-gold" /> A sua próxima viagem começa aqui
            </span>
            <h1 className="mt-7 text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              O mundo está <span className="text-brand-gold">mais perto</span> do que imagina.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-50/90">
              Viagens, reservas e experiências pensadas à sua medida. Conte com uma equipa que cuida de cada detalhe, do primeiro plano à chegada.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-4 font-extrabold text-brand-ink transition hover:bg-yellow-300" href="https://wa.me/258872293391">
                Planear a minha viagem <Icon className="h-5 w-5" name="arrow" />
              </a>
              <Link className="inline-flex items-center rounded-full border border-white/50 px-6 py-4 font-bold text-white transition hover:bg-white/10" href="/servicos/">Conheça os serviços</Link>
            </div>
          </div>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-3 border-t border-white/25 pt-6 sm:gap-8">
            <div><p className="text-2xl font-black text-brand-gold">À sua medida</p><p className="mt-1 text-xs text-white/75 sm:text-sm">Cada viagem é única</p></div>
            <div><p className="text-2xl font-black text-brand-gold">Perto de si</p><p className="mt-1 text-xs text-white/75 sm:text-sm">Atendimento dedicado</p></div>
            <div><p className="text-2xl font-black text-brand-gold">Sem fronteiras</p><p className="mt-1 text-xs text-white/75 sm:text-sm">Destinos nacionais e internacionais</p></div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Como podemos ajudar?" title="Tudo para a sua viagem, num só lugar." description="Planeamos consigo e tratamos dos detalhes para que possa aproveitar o caminho." />
            <Link className="inline-flex shrink-0 items-center gap-2 font-bold text-brand-blue hover:text-blue-800" href="/servicos/">Ver todos os serviços <Icon className="h-5 w-5" name="arrow" /></Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <article className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition hover:-translate-y-1" key={service.title}>
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${index % 2 ? "bg-brand-mist text-brand-blue" : "bg-yellow-50 text-brand-ink"}`}><Icon name={service.icon} /></span>
                <h3 className="mt-6 text-lg font-extrabold text-brand-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-mist px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-cover bg-center shadow-card" style={{ backgroundImage: "linear-gradient(180deg, transparent 45%, rgba(5,28,64,.55)), url(https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=85)" }}>
            <span className="absolute bottom-7 left-7 rounded-full bg-brand-gold px-5 py-2 text-sm font-extrabold text-brand-ink">Descubra Moçambique</span>
          </div>
          <div>
            <SectionHeading eyebrow="Feito para descobrir" title="Há um destino à sua espera." description="Do azul do Índico às paisagens naturais do interior, Moçambique está cheio de lugares que merecem ser vividos. Ajudamos a transformar inspiração num plano de viagem." />
            <Link className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 font-bold text-white hover:bg-blue-700" href="/destinos/">Inspire-se nos destinos <Icon className="h-5 w-5" name="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading centered eyebrow="O que nos guia" title="A confiança também faz parte da viagem." description="Trabalhamos para ser uma referência no turismo e na prestação de serviços em Moçambique, com qualidade, credibilidade e atenção genuína." />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {values.map((value, index) => <span className={`rounded-full px-5 py-3 text-sm font-bold ${index % 2 ? "bg-brand-mist text-brand-blue" : "bg-yellow-50 text-brand-ink"}`} key={value}>{value}</span>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 md:pb-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-brand-blue p-8 text-white md:flex-row md:items-center md:p-12">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Vamos conversar?</p><h2 className="mt-3 max-w-2xl text-3xl font-black md:text-4xl">Conte-nos para onde quer ir.</h2><p className="mt-3 text-blue-50/85">A nossa equipa está pronta para ajudar a planear a sua próxima viagem.</p></div>
          <a className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-gold px-6 py-4 font-extrabold text-brand-ink hover:bg-yellow-300" href="https://wa.me/258872293391">Fale connosco <Icon className="h-5 w-5" name="arrow" /></a>
        </div>
      </section>
    </>
  );
}
