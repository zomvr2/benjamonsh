"use client";
import Image from "next/image";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const display = { fontFamily: "var(--display)", fontWeight: 800 } as const;

const BADGE = (
  <svg viewBox="0 0 200 140">
    <rect x="7" y="7" width="186" height="126" rx="17" fill="white" stroke="white" strokeWidth="12" />
    <rect x="9" y="9" width="182" height="122" rx="16" fill="#fff7e6" stroke="#1f1d1c" strokeWidth="3" />
    <path d="M9 35V25a16 16 0 0 1 16-16h150a16 16 0 0 1 16 16v10Z" fill="#ff7a1a" stroke="#1f1d1c" strokeWidth="3" />
    <rect x="79" y="18" width="42" height="8" rx="4" fill="#fff7e6" stroke="#1f1d1c" strokeWidth="2" />
    <text x="24" y="62" fontSize="18" fill="#1f1d1c" style={display}>hola, me llamo</text>
    <text x="23" y="111" fontSize="46" fill="#1f1d1c" style={display}>benja</text>
    <path d="M153 91q13-10 23 1m-33 8q9 15 25 4" fill="none" stroke="#b34a00" strokeWidth="4" strokeLinecap="round" />
    <circle cx="139" cy="91" r="3.3" fill="#b34a00" />
  </svg>
);

const FOLDER = (
  <svg viewBox="0 0 120 104">
    <path d="M8 30V22a9 9 0 0 1 9-9h30l11 11h45a9 9 0 0 1 9 9v53a9 9 0 0 1-9 9H17a9 9 0 0 1-9-9Z" fill="#d9baff" stroke="white" strokeWidth="11" strokeLinejoin="round" />
    <path d="M8 30V22a9 9 0 0 1 9-9h30l11 11h45a9 9 0 0 1 9 9v53a9 9 0 0 1-9 9H17a9 9 0 0 1-9-9Z" fill="#7b4fb6" stroke="#1f1d1c" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="8" y="33" width="104" height="62" rx="9" fill="#d9baff" stroke="#1f1d1c" strokeWidth="2.5" />
    <text x="60" y="71" textAnchor="middle" fontSize="17" fill="#1f1d1c" style={display}>proyectos</text>
  </svg>
);

const CURSOR = (
  <svg viewBox="0 0 40 44">
    <path d="M7 6v29l8-7 6 12 6-3-6-12h11Z" fill="#1f1d1c" stroke="white" strokeWidth="4.5" strokeLinejoin="round" />
    <path d="m21 8 2-4m5 8 4-3m1 9 4-1" stroke="white" strokeWidth="6" strokeLinecap="round" />
    <path d="m21 8 2-4m5 8 4-3m1 9 4-1" stroke="#3cb6dd" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const STICKERS: { id: string; rotate: number; art: ReactNode }[] = [
  { id: "s-badge", rotate: -9, art: BADGE },
  { id: "s-folder", rotate: 7, art: FOLDER },
  { id: "s-stamp", rotate: 14, art: <Image src="/brand/sello-coquimbo.svg" alt="" width={168} height={168} draggable={false} /> },
  { id: "s-key", rotate: 10, art: <Image src="/brand/tecla.svg" alt="" width={128} height={128} draggable={false} /> },
  { id: "s-smile", rotate: -12, art: <Image src="/brand/guino.svg" alt="" width={128} height={128} draggable={false} /> },
  { id: "s-cursor", rotate: -6, art: CURSOR },
];

/** Stickers decorativos del hero: se «pegan» al cargar y se pueden arrastrar dentro del hero. */
const FINE = "(pointer: fine)";
const subscribe = (cb: () => void) => { const m = matchMedia(FINE); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

export default function Stickers() {
  const area = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Solo se arrastran con mouse; en táctil bloquearían el scroll.
  const fine = useSyncExternalStore(subscribe, () => matchMedia(FINE).matches, () => false);
  return (
    <div className="stickers" ref={area} aria-hidden="true">
      {STICKERS.map((s, i) => (
        <motion.div
          key={s.id}
          className={`sticker ${s.id}`}
          drag={fine}
          dragConstraints={area}
          dragElastic={0.15}
          dragTransition={{ bounceStiffness: 400, bounceDamping: 22 }}
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: s.rotate - 12 }}
          animate={{ opacity: 1, scale: 1, rotate: s.rotate }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 18, delay: 0.15 + i * 0.07 }}
          whileHover={reduce ? undefined : { rotate: 0, scale: 1.06 }}
          whileDrag={{ rotate: 0, scale: 1.1, cursor: "grabbing" }}
        >
          {s.art}
        </motion.div>
      ))}
    </div>
  );
}
