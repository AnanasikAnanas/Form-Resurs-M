import { IndustrialPhoto } from "./industrial-photo";
import { Action, Eyebrow, TextLink } from "./editorial";
import { MediaTrigger } from "./media-trigger";
import { Reveal } from "./reveal";
import { industrialPhotos } from "@/content/industrial";
import { visibleProjects } from "@/content/projects";
import { site } from "@/content/site";

export function CinematicHero() {
  const photo = industrialPhotos.hero;

  return <section className="cinematic-hero dark">
    <div className="wrap cinematic-hero-layout">
      <Reveal className="hero-copy cinematic-copy">
        <Eyebrow>Слесарная мастерская · {site.city}</Eyebrow>
        <h1><span className="hero-heading-line">Восстанавливаем</span> металл. <span>Возвращаем точность.</span></h1>
        <p className="lede">Ремонт и обслуживание пресс-форм, лазерная наплавка и полировка формообразующих поверхностей.</p>
        <div className="hero-actions">
          <Action href="/contacts/#inquiry">Рассчитать стоимость</Action>
          <Action href="/projects/" variant="outline">Смотреть выполненные работы</Action>
        </div>
      </Reveal>
      <Reveal as="figure" type="image" className="cinematic-frame">
        <div className="cinematic-viewport">
          <IndustrialPhoto photo={photo} sizes="(max-width: 760px) 100vw, (max-width: 1740px) 54vw, 940px" priority />
        </div>
        <figcaption>{photo.caption}</figcaption>
      </Reveal>
    </div>
  </section>;
}

export { ServiceCatalog as IndustrialServices } from "./service-catalog";

export function MetalInterlude() {
  const photo = industrialPhotos.macro;
  return <section className="metal-interlude dark" aria-labelledby="metal-interlude-title">
    <Reveal type="image" as="figure" className="metal-panorama">
      <IndustrialPhoto photo={photo} sizes="100vw" />
      <figcaption>{photo.caption}</figcaption>
    </Reveal>
    <div className="wrap metal-interlude-copy">
      <Reveal><Eyebrow>FRM / PRECISION METALWORKING</Eyebrow><h2 id="metal-interlude-title">Точность —<br />не случайность</h2><p className="metal-interlude-note">Внимание к поверхности. Работа с геометрией. Восстановление ресурса оснастки.</p></Reveal>
    </div>
  </section>;
}

export function FeaturedRestoration() {
  const project = visibleProjects.find(({ id }) => id === "frm-560");
  if (!project?.caseStudy || project.status !== "published") return null;
  const { caseStudy } = project;
  const panels = [
    { photo: industrialPhotos.before, slide: caseStudy.beforePhotos[1] },
    { photo: industrialPhotos.after, slide: caseStudy.afterPhotos[0] },
  ];

  return <article className="restoration-feature" id={project.id}>
    <Reveal className="restoration-copy">
      <Eyebrow>{caseStudy.formNumber}</Eyebrow>
      <h3>{project.title}</h3>
      <p>{project.work}</p>
      <TextLink href={`/projects/${project.id}/`}>Смотреть проект</TextLink>
    </Reveal>
    <div className="restoration-photos">
      {panels.map(({ photo, slide }) => <Reveal key={photo.file} as="figure" type="image" className="restoration-photo">
        <MediaTrigger src={slide.src} slides={panels.map((panel) => panel.slide)}>
          <div className="restoration-image"><IndustrialPhoto photo={photo} sizes="(max-width: 520px) 92vw, (max-width: 900px) 45vw, (max-width: 1660px) 29vw, 480px" /></div>
        </MediaTrigger>
        <figcaption>{photo.caption}</figcaption>
      </Reveal>)}
    </div>
  </article>;
}
