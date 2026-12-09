import { IndustrialPhoto } from "./industrial-photo";
import { Action, Eyebrow, TextLink } from "./editorial";
import { MediaTrigger } from "./media-trigger";
import { Reveal } from "./reveal";
import { industrialPhotos } from "@/content/industrial";
import { visibleProjects } from "@/content/projects";
import Image from "next/image";
import { workshopPhotos } from "@/content/workshop";
import { site } from "@/content/site";

export function CinematicHero() {
  const photo = workshopPhotos.mold;

  return <section className="craft-hero" aria-labelledby="craft-hero-title">
    <div className="wrap craft-grid">
      <p className="craft-kicker tool-line">Слесарная мастерская · {site.city}</p>
      <h1 className="craft-title" id="craft-hero-title">
        <span className="craft-title-mask"><span>Восстанавливаем<span className="craft-metal"> металл.</span></span></span>{" "}
        <span className="craft-title-mask"><span>Возвращаем точность.</span></span>
      </h1>
      <figure className="craft-hero-photo">
        <div className="craft-hero-media">
          <span className="craft-hero-tool" aria-hidden="true" />
          <picture>
            <source media="(max-width: 700px)" srcSet="/images/workshop/mold-hero-720.webp" />
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="eager" fetchPriority="high" />
          </picture>
        </div>
        <figcaption className="tool-line">{photo.caption}</figcaption>
      </figure>
      <div className="craft-hero-copy">
        <p>Ремонт и обслуживание пресс-форм, лазерная наплавка и полировка формообразующих поверхностей.</p>
        <Action href="/contacts/#inquiry">Рассчитать стоимость</Action>
        <TextLink href="/projects/">Смотреть выполненные работы</TextLink>
      </div>
    </div>
  </section>;
}

export { ServiceCatalog as IndustrialServices } from "./service-catalog";

export function MetalInterlude() {
  const photo = industrialPhotos.macro;
  return <section className="metal-interlude dark" aria-labelledby="metal-interlude-title">
    <figure className="metal-panorama">
      <IndustrialPhoto photo={photo} sizes="100vw" />
      <figcaption>{photo.caption}</figcaption>
    </figure>
    <div className="wrap metal-interlude-copy">
      <Reveal><h2 id="metal-interlude-title">Точность —<br />не случайность</h2><p className="metal-interlude-note">Внимание к поверхности. Работа с геометрией. Восстановление ресурса оснастки.</p></Reveal>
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
      <Eyebrow>01 / {caseStudy.formNumber}</Eyebrow>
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
