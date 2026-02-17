import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { motion } from "framer-motion";

interface LottieAnimationProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  fallbackIcon?: React.ReactNode;
}

export default function LottieAnimation({
  src,
  className = "",
  loop = true,
  autoplay = true,
  fallbackIcon,
}: LottieAnimationProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <DotLottieReact
        src={src}
        loop={loop}
        autoplay={autoplay}
        style={{ width: "100%", height: "100%" }}
      />
      {fallbackIcon && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0">
          {fallbackIcon}
        </div>
      )}
    </motion.div>
  );
}
