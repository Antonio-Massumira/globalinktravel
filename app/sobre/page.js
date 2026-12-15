import Link from "next/link";
import { Icon, PageHero, SectionHeading } from "../../components/site";

const values = [
  ["Profissionalismo", "Actuamos com competência, responsabilidade e dedicação."],
  ["Integridade", "Trabalhamos com honestidade, transparência e ética."],
  ["Compromisso", "Cumprimos os compromissos assumidos com clientes e parceiros."],
  ["Excelência", "Procuramos garantir qualidade em todos os serviços prestados."],
  ["Inovação", "Procuramos soluções modernas e eficientes."],
  ["Confiança", "Construímos relações sólidas e duradouras."],
  ["Pontualidade", "Respeitamos os prazos e horários estabelecidos."],
  ["Satisfação do cliente", "Colocamos as necessidades dos clientes no centro das decisões."],
];

export const metadata = { title: "Sobre nós" };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Sobre a Global Link Travel" title="Ligamos pessoas a novas possibilidades." description="Somos uma empresa moçambicana orientada para a excelência em turismo, viagens, reservas, consultoria e serviços complementares." />
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative min-h-[390px] overflow-hidden rounded-[2rem] bg-cover bg-center shadow-card" style={{ backgroundImage: "linear-gradient(180deg, transparent, rgba(5,28,64,.28)), url(https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=85)" }}>
            <span className="absolute bottom-6 left-6 rounded-full bg-brand-gold px-5 py-2 text-sm font-extrabold text-brand-ink">De Moçambique para o mundo</span>
          </div>
          <div>
            <SectionHeading eyebrow="Quem somos" title="Uma equipa próxima. Um mundo de possibilidades." description="A Global Link Travel & Serviços nasceu para tornar as viagens mais simples, pessoais e acessíveis. Combinamos profissionalismo, atenção ao detalhe e soluções modernas para acompanhar cada cliente e cada parceiro." />
            <div className="mt-8 rounded-2xl border-l-4 border-brand-gold bg-brand-mist p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">A nossa visão</p>
              <p className="mt-2 text-base font-semibold leading-7 text-brand-ink">Ser uma referência no turismo e na prestação de serviços em Moçambique, expandindo a nossa presença nacional e internacional com qualidade, credibilidade e excelência no atendimento.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-brand-mist px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading centered eyebrow="Os nossos valores" title="A forma como fazemos as coisas importa." description="São estes princípios que orientam as nossas decisões e a relação com cada cliente, equipa e parceiro." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([title, description], index) => (
              <article className="rounded-2xl bg-white p-6 shadow-sm" key={title}>
                <span className={`flex h-10 w-10 items-center justify-center rounded-full ${index % 2 ? "bg-brand-mist text-brand-blue" : "bg-yellow-50 text-brand-ink"}`}><Icon className="h-5 w-5" name="check" /></span>
                <h2 className="mt-4 font-extrabold text-brand-ink">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-brand-ink p-8 text-white md:flex-row md:items-center md:p-12">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Será um prazer ajudar</p><h2 className="mt-3 text-3xl font-black">A sua viagem começa com uma conversa.</h2></div>
          <Link className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-4 font-bold text-brand-ink hover:bg-yellow-300" href="/contactos/">Entre em contacto <Icon name="arrow" /></Link>
        </div>
      </section>
    </>
  );
}
