import { useEffect, useRef, useState } from "react";
import { Box } from "@mantine/core";
import classes from "../styles/effects.module.css";

type RevealProps = {
  children: React.ReactNode;
  /** Extra delay in ms before the reveal starts (for staggering). */
  delay?: number;
};

/** Fades + slides content in the first time it scrolls into view. */
export function Reveal({ children, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      className={`${classes.reveal} ${visible ? classes.revealVisible : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Box>
  );
}
