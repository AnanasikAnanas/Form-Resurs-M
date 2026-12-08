import { Reveal } from "@/components/reveal";
import { WorkshopPhoto } from "@/components/workshop-photo";
import { ContactBand, Process, TextLink } from "@/components/editorial";
import { CinematicHero, FeaturedRestoration, IndustrialServices, MetalInterlude } from "@/components/industrial-editorial";
import { pageMeta } from "@/content/seo";
import { SealRestorationCase } from "@/components/seal-restoration-case";

export const metadata = pageMeta("Ремонт и обслуживание пресс-форм в Подольске", "Слесарная мастерская в Подольске. Ремонт и обслуживание пресс-форм, лазерная наплавка и полировка формообразующих поверхностей.", "/");

const tasks = [
  ["Износ рабочих поверхностей", "Оценка состояния кромок, вставок и сопряжений перед восстановлением."],
  ["Нарушение работы оснастки", "Осмотр подвижных узлов и участков смыкания для уточнения причин."],
  ["Локальные повреждения металла", "Оценка возможности наплавки с учётом материала и расположения дефекта."],
  ["Следы на формообразующей поверхности", "Доводка рабочей зоны с учётом требований к фактуре изделия."],
];

export default function Home() {
  return <>
    <CinematicHero />
    <section className="section craft-services" aria-labelledby="home-services-title">
      <div className="wrap">
        <Reveal className="section-heading industrial-heading"><h2 id="home-services-title">Услуги мастерской</h2><TextLink href="/services/">Все услуги</TextLink></Reveal>
        <IndustrialServices />
      </div>
    </section>
    <MetalInterlude />
    <section className="section craft-workshop">
      <div className="wrap workshop-editorial">
        <Reveal className="paragraph-stack workshop-editorial-copy">
          <h2>Слесарная мастерская</h2>
          <p className="section-lede">Работаем с оснасткой, которая уже используется в производстве.</p>
          <p>Подход к ремонту определяем по состоянию и назначению оснастки. Слесарная доработка позволяет довести рабочие участки после восстановления металла.</p>
          <TextLink href="/about/">О компании</TextLink>
        </Reveal>
        <WorkshopPhoto photo="bench" className="workshop-editorial-photo" sizes="(max-width: 760px) 92vw, 46vw" />
      </div>
    </section>
    <section className="section dark craft-tasks">
      <div className="wrap split">
        <Reveal type="side"><h2>Производственные задачи</h2><p className="section-caption">Перечень работ согласуем после предварительного рассмотрения оснастки.</p></Reveal>
        <ul className="task-list">{tasks.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ul>
      </div>
    </section>
    <section className="section craft-archive">
      <div className="wrap">
        <Reveal className="section-heading"><h2>Наши работы</h2><TextLink href="/projects/">К портфолио</TextLink></Reveal>
        <FeaturedRestoration />
        <SealRestorationCase />
      </div>
    </section>
    <Process />
    <ContactBand />
  </>;
}
