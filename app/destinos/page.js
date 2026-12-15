import Link from "next/link";
import { Icon, PageHero, SectionHeading } from "../../components/site";

const destinations = [
  { name: "Maputo", region: "Moçambique", image: "destination-maputo", text: "Uma capital vibrante, com cultura, sabores e vida à beira-mar." },
  { name: "Tofo", region: "Inhambane", image: "destination-beach", text: "Praias de areia clara e dias tranquilos junto ao Índico." },
  { name: "Gorongosa", region: "Sofala", image: "destination-wildlife", text: "Natureza, paisagens amplas e uma experiência de safari memorável." },
  { name: "Bazaruto", region: "Vilankulo", image: "destination-island", text: "Um arquipélago de águas azul-turquesa e beleza natural singular." },
];

export const metadata = { title: "Destinos" };

export default function DestinationsPage() {
  return (
    <>
      <PageHero eyebrow="Inspire-se" title="Moçambique e o mundo, à sua espera." description="Encontre inspiração para a sua próxima viagem. A nossa equipa ajuda a transformar o destino que imagina num itinerário à sua medida." />
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Favoritos para descobrir" title="Comece por onde a curiosidade o levar." description="Quatro ideias para se inspirar — e muitas outras possibilidades para explorar connosco." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <article className={`group relative flex min-h-[390px] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-cover bg-center p-6 text-white shadow-card transition hover:-translate-y-1 ${destination.image}`} key={destination.name}>
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-brand-ink">{destination.region}</span>
                <h2 className="text-2xl font-black">{destination.name}</h2>
                <p className="mt-2 text-sm leading-6 text-white/85">{destination.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-brand-mist px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">A próxima aventura é sua</p><h2 className="mt-3 max-w-2xl text-3xl font-black text-brand-ink">Tem outro destino em mente?</h2><p className="mt-3 text-slate-600">Partilhe os seus planos connosco — tratamos de ajudar a organizar o caminho.</p></div>
          <Link className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-4 font-bold text-white hover:bg-blue-700" href="/contactos/">Planear uma viagem <Icon name="arrow" /></Link>
        </div>
      </section>
    </>
  );
}
