"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { industrialMotion } from "@/lib/industrial-motion";
import { PhotoCut } from "./photo-cut";
import { lockScroll } from "@/lib/scroll-lock";

export type MediaSlide = { src: string; alt: string; caption: string };

export default function MediaViewer({ slides, initial, onClose }: { slides: MediaSlide[]; initial: number; onClose: () => void }) {
  const [index, setIndex] = useState(initial);
  const [closing, setClosing] = useState(false);
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const move = (direction: number) => setIndex(current => (current + direction + slides.length) % slides.length);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    const unlock = lockScroll();
    return () => { element?.close(); unlock(); };
  }, []);
  function finishClose() {
    dialog.current?.close();
    onClose();
  }

  function dismiss() {
    if (reduced) finishClose();
    else setClosing(true);
  }

  return createPortal(<motion.dialog
    ref={dialog}
    className="media-viewer"
    aria-label="Просмотр фотографий"
    initial={false}
    animate={{ opacity: closing ? 0 : 1 }}
    transition={reduced ? { duration: 0 } : industrialMotion.exit}
    onAnimationComplete={() => { if (closing) finishClose(); }}
    onCancel={event => { event.preventDefault(); dismiss(); }}
    onKeyDown={event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1); }
  }}>
    <div className="media-toolbar"><span>{index + 1} / {slides.length}</span><button type="button" autoFocus onClick={dismiss} aria-label="Закрыть просмотр">Закрыть ×</button></div>
    <div className="media-stage" onTouchStart={event => { touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null; }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={event => {
      if (touch.current !== null && event.changedTouches.length === 1) {
        const delta = event.changedTouches[0].clientX - touch.current.x;
        const vertical = event.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(delta) > 60 && Math.abs(delta) > Math.abs(vertical) * 1.2) move(delta > 0 ? -1 : 1);
      }
      touch.current = null;
    }}>
      <PhotoCut
        selected={slide.src}
        className={() => "media-stage-photo"}
        renderPhoto={(src, ready) => <Image src={src} alt={slides.find(item => item.src === src)?.alt ?? ""} fill sizes="100vw" onLoad={ready} onError={ready} />}
      />
    </div>
    <div className="media-footer"><p role="status" aria-live="polite">{slide.caption}</p>{slides.length > 1 && <div><button type="button" onClick={() => move(-1)} aria-label="Предыдущая фотография">←</button><button type="button" onClick={() => move(1)} aria-label="Следующая фотография">→</button></div>}</div>
  </motion.dialog>, document.body);
}
