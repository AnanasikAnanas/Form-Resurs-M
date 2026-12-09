"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { PhotoCut } from "./photo-cut";
import { MediaTrigger } from "./media-trigger";
import { ArrowDownRight } from "lucide-react";
import { sealRestoration as content } from "@/content/seal-restoration";

const slides = content.stages.map(stage => ({
  src: `/images/seal-restoration/${stage.image}-964.webp`,
  alt: stage.alt,
  caption: stage.title,
}));

export function SealRestorationCase() {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = content.stages[active];
  return <article className="seal-case" aria-labelledby={`${id}-title`}>
    <header className="seal-case-heading">
      <p className="eyebrow">02 / Лазерная наплавка</p>
      <h3 id={`${id}-title`}>{content.title}</h3>
      <p>{content.description}</p>
    </header>
    <div className="seal-case-layout">
      <div className="seal-case-tabs" style={{ "--active-stage": active } as CSSProperties} role="tablist" aria-orientation="vertical" aria-label="Этапы восстановления" onKeyDown={event => {
        let next = active;
        if (["ArrowRight", "ArrowDown"].includes(event.key)) next = (active + 1) % content.stages.length;
        else if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = (active + content.stages.length - 1) % content.stages.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = content.stages.length - 1;
        else return;
        event.preventDefault();
        setActive(next);
        tabs.current[next]?.focus();
      }}>
        {content.stages.map((item, index) => <button key={item.image} ref={element => { tabs.current[index] = element; }} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} className={index === 2 ? "seal-case-result" : undefined} onClick={() => setActive(index)}>
          <span className="seal-case-number">0{index + 1}</span><span>{item.title}</span><ArrowDownRight size={22} aria-hidden="true" />
        </button>)}
      </div>
      <div className="seal-case-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0}>
        <MediaTrigger src={slides[active].src} slides={slides}>
          <span className="seal-case-image">
            <PhotoCut
              selected={stage.image}
              className={key => key === content.stages[2].image ? "is-result" : ""}
              renderPhoto={(key, ready) => {
                const frame = content.stages.find(item => item.image === key)!;
                const src = `/images/seal-restoration/${key}`;
                return <>
                  <picture>
                    <source srcSet={`${src}-480.webp 480w, ${src}-964.webp 964w`} sizes="(max-width: 700px) 90vw, 58vw" />
                    <img src={`${src}-964.webp`} width={964} height={1280} alt={frame.alt} loading="lazy" onLoad={ready} onError={ready} />
                  </picture>
                  <span className="seal-case-marker" style={{ left: `${frame.point[0]}%`, top: `${frame.point[1]}%` }} aria-hidden="true"><i /><span>{frame.annotation}</span></span>
                </>;
              }}
            />
            <span className="seal-case-photo-label" aria-hidden="true">Этап восстановления <b className="motion-ordinal"><span key={active}>0{active + 1}</span> / 03</b></span>
          </span>
        </MediaTrigger>
        <div className="seal-case-caption" key={stage.image}><span>0{active + 1} / {stage.title}</span><p>{stage.text}</p></div>
      </div>
    </div>
  </article>;
}
