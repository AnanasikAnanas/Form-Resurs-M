import { ContactBand, PageIntro, ProjectList } from "@/components/editorial";
import { FeaturedRestoration } from "@/components/industrial-editorial";
import { visibleProjects } from "@/content/projects";
import { pageMeta } from "@/content/seo";

export const metadata = pageMeta("Наши работы", "Портфолио слесарной мастерской. Материалы о ремонте, обслуживании и восстановлении пресс-форм.", "/projects/");

export default function ProjectsPage() {
  const remaining = visibleProjects.filter(({ id }) => id !== "frm-560");
  const projects = remaining.filter(({ status }) => status === "published");
  const examples = remaining.filter(({ status }) => status === "demo");
  return <>
    <PageIntro title="Наши работы" description="Ремонт, обслуживание и восстановление пресс-форм." />
    <section className="section craft-archive"><div className="wrap">
      <h2 className="sr-only">Портфолио мастерской</h2>
      <FeaturedRestoration />
      {projects.length > 0 && <ProjectList projects={projects} />}
      {examples.length > 0 && <div className="portfolio-examples">
        <div className="section-heading"><h2>Примеры оформления</h2></div>
        <ProjectList projects={examples} compact textOnly />
      </div>}
    </div></section>
    <ContactBand />
  </>;
}
