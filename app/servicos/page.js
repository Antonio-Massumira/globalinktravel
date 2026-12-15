import Link from "next/link";
import { Icon, PageHero, SectionHeading } from "../../components/site";

const services = [
  { icon: "plane", title: "Reservas e emissão de bilhetes aéreos", description: "Apoiamos a organização dos seus voos, ajudando a encontrar opções que se adequem ao itinerário e às datas da viagem." },
  { icon: "bed", title: "Reservas de hotéis", description: "Planeie a sua estadia com apoio para encontrar alojamento de acordo com o destino e as suas preferências." },
  { icon: "compass", title: "Pacotes turísticos", description: "Experiências e pacotes turísticos nacionais e internacionais, para descobrir novos lugares ao seu ritmo." },
  { icon: "passport", title: "Assistência na obtenção de vistos", description: "Orientação e assistência na preparação do processo de visto e da documentação necessária." },
  { icon: "car", title: "Transfers e aluguer de viaturas", description: "Opções de transporte para facilitar as deslocações durante a sua viagem." },
  { icon: "shield", title: "Seguros de viagem", description: "Informação e apoio na escolha de soluções de seguro de viagem para viajar com maior tranquilidade." },
  { icon: "heart", title: "Excursões e experiências turísticas", description: "Descubra actividades e experiências para aproveitar ao máximo cada destino." },
];

export const metadata = { title: "Serviços" };

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="O seu parceiro de viagem" title="Serviços pensados para ir mais longe." description="Da reserva ao regresso, reunimos o essencial para planear a sua viagem com confiança e tranquilidade." />
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="O que fazemos" title="Apoio em cada etapa." description="Soluções de viagem e serviços complementares, com atendimento profissional e próximo." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article className="rounded-3xl border border-slate-100 p-7 shadow-card" key={service.title}>
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${index % 2 ? "bg-brand-mist text-brand-blue" : "bg-yellow-50 text-brand-ink"}`}><Icon name={service.icon} /></span>
                <h2 className="mt-6 text-xl font-extrabold text-brand-ink">{service.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-brand-mist px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Tem uma viagem em mente?</p><h2 className="mt-3 text-3xl font-black text-brand-ink">Vamos ajudar a planear.</h2></div>
          <Link className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-4 font-bold text-white hover:bg-blue-700" href="/contactos/">Fale com a nossa equipa <Icon name="arrow" /></Link>
        </div>
      </section>
    </>
  );
}
