"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

type Point = { x: number; y: number };
type View = Point & { scale: number };
const fit: View = { x: 0, y: 0, scale: 1 };
const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value));
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const center = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

export function ZoomableStage({ children, onMove, slide }: {
  children: ReactNode;
  onMove: (direction: number) => void;
  slide: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const swipe = useRef<Point | null>(null);
  const [view, setView] = useState(fit);
  const [previousSlide, setPreviousSlide] = useState(slide);
  if (previousSlide !== slide) {
    setPreviousSlide(slide);
    setView(fit);
  }

  function transform(factor: number, from: Point, to: Point) {
    const rect = stage.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setView(old => {
      const scale = Math.max(1, Math.min(4, old.scale * factor));
      const ratio = scale / old.scale;
      return {
        scale,
        x: clamp(to.x - cx - (from.x - cx - old.x) * ratio, rect.width * (scale - 1) / 2),
        y: clamp(to.y - cy - (from.y - cy - old.y) * ratio, rect.height * (scale - 1) / 2),
      };
    });
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const point = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, point);
    event.currentTarget.setPointerCapture(event.pointerId);
    swipe.current = pointers.current.size === 1 && view.scale === 1 ? point : null;
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const contacts = pointers.current;
    const last = contacts.get(event.pointerId);
    if (!last) return;
    const next = { x: event.clientX, y: event.clientY };
    contacts.set(event.pointerId, next);
    if (contacts.size === 1 && view.scale > 1) transform(1, last, next);
    if (contacts.size !== 2) return;
    const other = Array.from(contacts).find(([id]) => id !== event.pointerId)![1];
    transform(distance(next, other) / Math.max(1, distance(last, other)), center(last, other), center(next, other));
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    if (!pointers.current.delete(event.pointerId)) return;
    const origin = swipe.current;
    swipe.current = null;
    if (!origin || event.type !== "pointerup" || view.scale !== 1) return;
    const dx = event.clientX - origin.x;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(event.clientY - origin.y) * 1.2) onMove(dx > 0 ? -1 : 1);
  }

  return <div className="viewer-canvas">
    <div className="media-stage" ref={stage} data-zoomed={view.scale > 1 || undefined}
      onPointerDown={start} onPointerMove={move} onPointerUp={finish} onLostPointerCapture={finish} onPointerCancel={finish}
      onDoubleClick={event => {
        if (view.scale > 1) setView(fit);
        else {
          const point = { x: event.clientX, y: event.clientY };
          transform(2, point, point);
        }
      }}>
      <div className="viewer-image-plane" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}>{children}</div>
    </div>
    <div className="viewer-zoom" role="group" aria-label="Масштаб фотографии">
      <button type="button" aria-label="Уменьшить фото" disabled={view.scale <= 1} onClick={() => setView(old => {
        const scale = Math.max(1, old.scale / 2);
        return { scale, x: 0, y: 0 };
      })}>−</button>
      <output aria-label="Масштаб">{Math.round(view.scale * 100)}%</output>
      <button type="button" aria-label="Увеличить фото" disabled={view.scale >= 4} onClick={() => setView(old => ({ scale: Math.min(4, old.scale * 2), x: 0, y: 0 }))}>+</button>
    </div>
  </div>;
}
