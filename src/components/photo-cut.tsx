"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { industrialMotion } from "@/lib/industrial-motion";

type Props<T extends string> = {
  selected: T;
  renderPhoto: (key: T, ready: () => void) => ReactNode;
  className?: (key: T) => string;
};

const openMask = "inset(0 0% 0 0)";

export function PhotoCut<T extends string>({ selected, renderPhoto, className }: Props<T>) {
  const [shown, setShown] = useState(selected);
  const keys = shown === selected ? [shown] : [shown, selected];

  return keys.map(key => <PhotoLayer
    key={key}
    entering={key !== shown}
    className={className?.(key)}
    render={ready => renderPhoto(key, ready)}
    onSettled={() => setShown(key)}
  />);
}

function PhotoLayer({ entering, className = "", render, onSettled }: {
  entering: boolean;
  className?: string;
  render: (ready: () => void) => ReactNode;
  onSettled: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const reduced = useReducedMotion();
  const cutting = entering && loaded;
  const mask = entering && !loaded ? "inset(0 100% 0 0)" : openMask;

  return <motion.span
    className={`motion-cut-layer ${className}`}
    data-cut={cutting || undefined}
    aria-hidden={entering || undefined}
    initial={false}
    animate={{ clipPath: mask }}
    transition={cutting && !reduced ? industrialMotion.cut : { duration: 0 }}
    onAnimationComplete={() => { if (cutting) onSettled(); }}
  >
    {render(() => setLoaded(true))}
    {cutting && !reduced && <motion.span
      aria-hidden="true"
      className="motion-cut-tool"
      initial={{ x: "-100%", opacity: 1 }}
      animate={{ x: "0%", opacity: [1, 1, 0] }}
      transition={industrialMotion.cut}
    />}
  </motion.span>;
}
