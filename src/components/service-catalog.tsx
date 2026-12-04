"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IndustrialPhoto } from "./industrial-photo";
import { Reveal } from "./reveal";
import { services, serviceUrl } from "@/content/services";
import { serviceOrder, servicePhotography } from "@/content/industrial";

const orderedServices = serviceOrder.map((slug) => services.find((service) => service.slug === slug)!);
const ease = [.22, 1, .36, 1] as const;

export function ServiceCatalog() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const id = useId();
  const service = orderedServices[active];
  const photo = servicePhotography[service.slug];

  return <div className="service-catalog">
    <div className="catalog-list">
      {orderedServices.map((item, index) => {
        const image = servicePhotography[item.slug];
        return <details key={item.slug} className="catalog-item" open={active === index}>
          <summary onClick={(event) => {
            event.preventDefault();
            setActive(index);
          }} aria-controls={`${id}-${item.slug}`}>
            <span className="catalog-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.shortTitle}</h3>
            <ArrowUpRight className="catalog-arrow" size={23} aria-hidden="true" />
          </summary>
          <div className="catalog-item-content" id={`${id}-${item.slug}`}>
            <p>{item.summary}</p>
            <Link href={serviceUrl(item.slug)} className="text-link">Подробнее об услуге<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <figure className={`catalog-mobile-photo industrial-service--${item.slug}`}>
              <IndustrialPhoto photo={image} sizes="(max-width: 760px) 90vw, 1px" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          </div>
        </details>;
      })}
    </div>
    <Reveal type="fade" className="catalog-preview" >
      <div className="catalog-preview-heading" aria-hidden="true">
        <span>FRM / ENGINEERING</span>
        <span>{String(active + 1).padStart(2, "0")} / 04</span>
      </div>
      <div className="catalog-image-stage">
        <AnimatePresence initial={false}>
          <motion.figure
            key={service.slug}
            className={`catalog-photo industrial-service--${service.slug}`}
            initial={reduced ? false : { clipPath: "inset(0 100% 0 0)", scale: 1.025 }}
            animate={{ clipPath: "inset(0 0% 0 0)", scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : .55, ease }}
          >
            <IndustrialPhoto photo={photo} sizes="(max-width: 760px) 1px, (max-width: 1660px) 54vw, 870px" />
          </motion.figure>
        </AnimatePresence>
        <span className="catalog-cross catalog-cross-top" aria-hidden="true" />
        <span className="catalog-cross catalog-cross-bottom" aria-hidden="true" />
      </div>
      <p className="catalog-photo-caption">{photo.caption}</p>
    </Reveal>
  </div>;
}
