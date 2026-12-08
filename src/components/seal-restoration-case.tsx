"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { sealRestoration as content } from "@/content/seal-restoration";

export function SealRestorationCase() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = content.stages[active];
  return <article className="seal-case" aria-labelledby={`${id}-title`}>
    <header className="seal-case-heading">
      <p className="eyebrow">FRM / ENGINEERING CASE</p>
      <h3 id={`${id}-title`}>{content.title}</h3>
      <p>{content.description}</p>
    </header>
    <div className="seal-case-layout">
      <div className="seal-case-tabs" role="tablist" aria-label="Этапы восстановления" onKeyDown={event => {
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
      <div className={`seal-case-panel${active === 2 ? " is-result" : ""}`} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0}>
        <div className="seal-case-image">
          <AnimatePresence initial={false} mode="wait">
            <motion.figure key={stage.image} initial={reduced ? false : { opacity: 0, clipPath: "inset(0 10% 0 0)" }} animate={{ opacity: 1, clipPath: "inset(0)" }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}>
              <picture><source srcSet={`/images/seal-restoration/${stage.image}-480.webp 480w, /images/seal-restoration/${stage.image}-964.webp 964w`} sizes="(max-width: 700px) 90vw, 58vw" /><img src={`/images/seal-restoration/${stage.image}-964.webp`} width={964} height={1280} alt={stage.alt} loading="lazy" /></picture>
              <span className="seal-case-marker" style={{ left: `${stage.point[0]}%`, top: `${stage.point[1]}%` }} aria-hidden="true"><i /><span>{stage.annotation}</span></span>
            </motion.figure>
          </AnimatePresence>
          <span className="seal-case-photo-label" aria-hidden="true">FRM / LASER CLADDING <b>0{active + 1} / 03</b></span>
        </div>
        <div className="seal-case-caption"><span>0{active + 1} / {stage.title}</span><p>{stage.text}</p></div>
      </div>
    </div>
  </article>;
}
