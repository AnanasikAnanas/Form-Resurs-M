"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PhotoCut } from "./photo-cut";
import { IndustrialPhoto } from "./industrial-photo";
import { Reveal } from "./reveal";
import { services, serviceUrl } from "@/content/services";
import { serviceOrder, servicePhotography } from "@/content/industrial";

const orderedServices = serviceOrder.map((slug) => services.find((service) => service.slug === slug)!);

export function ServiceCatalog() {
  const [active, setActive] = useState(0);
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
              <IndustrialPhoto photo={image} sizes="(max-width: 860px) 90vw, 1px" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          </div>
        </details>;
      })}
    </div>
    <Reveal type="fade" className="catalog-preview" >
      <div className="catalog-preview-heading" aria-hidden="true">
        <span key={service.slug} className="motion-catalog-label">{service.shortTitle}</span>
        <span className="motion-ordinal"><span key={active}>{String(active + 1).padStart(2, "0")}</span> / 04</span>
      </div>
      <div className="catalog-image-stage">
        <PhotoCut
          selected={service.slug}
          className={slug => `catalog-photo industrial-service--${slug}`}
          renderPhoto={(slug, ready) => <IndustrialPhoto
            photo={servicePhotography[slug]}
            onReady={ready}
            sizes="(max-width: 860px) 1px, (max-width: 1660px) 54vw, 870px"
          />}
        />
      </div>
      <p className="catalog-photo-caption"><span key={service.slug} className="motion-catalog-label">{photo.caption}</span></p>
    </Reveal>
  </div>;
}
