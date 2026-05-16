"use client";

import { animate, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import { motion } from "framer-motion";

interface Props {
  value: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
}

export function AnimatedNumber({ value, duration = 0.9, format, className }: Props) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (latest) => (format ? format(latest) : Math.round(latest).toString()));

  useEffect(() => {
    const controls = animate(mv, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [value, duration, mv]);

  return <motion.span className={className}>{text}</motion.span>;
}
