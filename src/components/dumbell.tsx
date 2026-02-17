import React, { useEffect, useRef } from "react";
import { Dumbbell } from "lucide-react";

interface Props {
  size?: number;
  color?: string;
  scale?: number;
}

export default function DumbbellCursor({
  size = 32,
  color = "#FFC66D",
  scale = 1,
}: Props) {
  const elRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: -9999, y: -9999, visible: true });
  const current = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    // Always hide native cursor site-wide while component is mounted
    document.documentElement.classList.add("custom-cursor-hidden");

    const onPointerMove = (ev: PointerEvent) => {
      target.current.x = ev.clientX;
      target.current.y = ev.clientY;
      target.current.visible = true;
    };

    const onPointerLeave = () => {
      target.current.visible = false;
    };

    const createSpark = (x: number, y: number) => {
      const container = document.createElement("div");
      container.className = "dumbbell-spark";
      // Create multiple particles
      const count = 8;
      for (let i = 0; i < count; i++) {
        const sp = document.createElement("span");
        const angle = (i / count) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
        const dist = 22 + Math.random() * 18;
        const tx = Math.round(Math.cos(angle) * dist) + "px";
        const ty = Math.round(Math.sin(angle) * dist) + "px";
        sp.style.setProperty("--tx", tx);
        sp.style.setProperty("--ty", ty);
        sp.style.left = "50%";
        sp.style.top = "50%";
        sp.style.background = i % 2 === 0 ? "#ffeaa7" : "#ffd37a";
        container.appendChild(sp);
      }
      if (el) {
        el.appendChild(container);
        // remove after animation
        setTimeout(() => container.remove(), 720);
      }
    };

    const onPointerDown = (ev: PointerEvent) => {
      // add active class briefly
      el.classList.add("active");
      setTimeout(() => el.classList.remove("active"), 140);
      createSpark(ev.clientX, ev.clientY);
    };

    const loop = () => {
      const t = target.current;
      const c = current.current;
      // smoothing
      c.x += (t.x - c.x) * 0.18;
      c.y += (t.y - c.y) * 0.18;
      if (el) {
        el.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%) scale(${t.visible ? scale : 0.9})`;
        el.style.opacity = t.visible ? "1" : "0";
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.documentElement.classList.remove("custom-cursor-hidden");
    };
  }, [scale]);

  return (
    <div
      ref={elRef}
      className="dumbbell-cursor fixed z-[9999] top-0 left-0 w-auto h-auto opacity-0"
      style={{
        transform: "translate3d(-9999px,-9999px,0)",
        width: size,
        height: size,
      }}
      aria-hidden
    >
      <div
        style={{
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Dumbbell color={color} size={Math.max(14, size * 0.6)} />
      </div>
    </div>
  );
}
