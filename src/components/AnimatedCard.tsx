import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
  glow?: boolean;
}

export default function AnimatedCard({
  children,
  className = "",
  delay = 0,
  hover = true,
  glow = false,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={hover ? { y: -4, transition: { duration: 0.25 } } : undefined}
      className={`relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl overflow-hidden group ${
        glow ? "shadow-[0_0_40px_rgba(180,156,120,0.06)]" : ""
      } ${className}`}
    >
      {glow && (
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-warm-400/10 via-transparent to-sage-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
      )}
      {children}
    </motion.div>
  );
}
