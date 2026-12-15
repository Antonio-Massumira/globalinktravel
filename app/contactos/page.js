import { Icon, PageHero, SectionHeading } from "../../components/site";

export const metadata = { title: "Contactos" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Estamos por perto" title="Vamos planear a sua próxima viagem?" description="Partilhe os seus planos connosco. A nossa equipa está disponível para esclarecer dúvidas e ajudar a encontrar a solução certa para si." />
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHeading eyebrow="Fale connosco" title="Conte-nos como podemos ajudar." description="Escolha a forma mais conveniente para si. Estamos prontos para conversar sobre viagens, reservas e os nossos serviços." />
            <div className="mt-9 space-y-4">
              <a className="flex items-center gap-5 rounded-2xl border border-slate-100 p-5 transition hover:border-brand-blue/30 hover:shadow-card" href="tel:+258863428008">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-mist text-brand-blue"><Icon name="car" /></span>
                <span><span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Telefone</span><span className="mt-1 block font-extrabold text-brand-ink">+258 86 342 8008</span></span>
              </a>
              <a className="flex items-center gap-5 rounded-2xl border border-slate-100 p-5 transition hover:border-brand-blue/30 hover:shadow-card" href="https://wa.me/258863428008">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-50 text-brand-ink"><span className="text-xl" aria-hidden="true">◉</span></span>
                <span><span className="block text-xs font-bold uppercase tracking-wider text-slate-500">WhatsApp</span><span className="mt-1 block font-extrabold text-brand-ink">Envie-nos uma mensagem</span></span>
              </a>
              <div className="flex items-center gap-5 rounded-2xl border border-slate-100 p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-mist text-brand-blue"><Icon name="compass" /></span>
                <span><span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Visite-nos</span><span className="mt-1 block font-extrabold text-brand-ink">Rua da Resistência, n.º 743</span><span className="mt-1 block text-sm text-slate-600">Maxaquene, Maputo, Moçambique</span></span>
              </div>
            </div>
            <a className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-4 font-bold text-white transition hover:bg-blue-700" href="https://wa.me/258863428008">Iniciar conversa no WhatsApp <Icon className="h-5 w-5" name="arrow" /></a>
          </div>
          <aside className="flex min-h-[430px] flex-col justify-between rounded-[2rem] bg-brand-mist p-8 md:p-10">
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-blue shadow-sm"><Icon className="h-7 w-7" name="compass" /></span>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Global Link Travel &amp; Serviços</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-brand-ink">O seu próximo destino começa aqui.</h2>
              <p className="mt-4 leading-7 text-slate-600">Para viagens, reservas, consultoria ou informações sobre os nossos serviços, estamos disponíveis para ajudar.</p>
            </div>
            <div className="mt-10 border-t border-brand-blue/10 pt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Atendimento</p>
              <p className="mt-2 font-bold text-brand-ink">Contacte-nos por telefone ou WhatsApp</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
