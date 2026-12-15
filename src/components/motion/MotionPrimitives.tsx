import React, { useRef, useState, useEffect, ReactNode } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  MotionValue,
} from 'motion/react';

// 1. FadeIn — GPU-composited entrance animation with reduced-motion fallback
interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.5,
  yOffset = 20,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 2. Magnetic — Smooth pointer-following attraction with proper listener cleanup
interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export const Magnetic: React.FC<MagneticProps> = ({
  children,
  strength = 0.22,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setPosition({
        x: (e.clientX - centerX) * strength,
        y: (e.clientY - centerY) * strength,
      });
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    node.addEventListener('mousemove', handleMouseMove, { passive: true });
    node.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    return () => {
      node.removeEventListener('mousemove', handleMouseMove);
      node.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength, prefersReduced]);

  return (
    <motion.div
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, mass: 0.2 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

// 3. AnimatedText — Character-by-character scroll-reveal text animation
interface AnimatedTextProps {
  text: string;
  className?: string;
  staggerMs?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  staggerMs = 18,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(' ');

  return (
    <p className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <motion.span
          key={wIdx}
          aria-hidden="true"
          initial={{ opacity: 0.2, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.32,
            delay: Math.min(wIdx * (staggerMs / 1000), 0.55),
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block whitespace-nowrap mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
};

// 4. ScrollMarquee — Scroll-responsive opposite-direction marquee
interface ScrollMarqueeProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  className?: string;
}

export const ScrollMarquee: React.FC<ScrollMarqueeProps> = ({
  children,
  direction = 'left',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const xShift: MotionValue<string> = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left' ? ['0%', '-18%'] : ['-18%', '0%']
  );

  if (prefersReduced) {
    return (
      <div ref={containerRef} className={`overflow-x-auto ${className}`}>
        <div className="flex gap-5 w-max">{children}</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div style={{ x: xShift }} className="flex gap-5 w-max will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

// 5. StickyProjectCard — Editorial scale reveal card
interface StickyProjectCardProps {
  children: ReactNode;
  index: number;
  total: number;
  className?: string;
}

export const StickyProjectCard: React.FC<StickyProjectCardProps> = ({
  children,
  index,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.25), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 6. PolaroidReveal — Editorial collage / Polaroid card tilt & hover frame
interface PolaroidRevealProps {
  children: ReactNode;
  tiltDeg?: number;
  className?: string;
}

export const PolaroidReveal: React.FC<PolaroidRevealProps> = ({
  children,
  tiltDeg = 0,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, rotate: tiltDeg }}
      whileInView={{ opacity: 1, y: 0, rotate: tiltDeg }}
      whileHover={{ y: -5, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

// 7. StaggeredList — Coordinated list entrance
interface StaggeredListProps {
  children: ReactNode;
  className?: string;
}

export const StaggeredList: React.FC<StaggeredListProps> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggeredItem: React.FC<{ children: ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 8. FloatingObject — Subtle scroll/pointer parallax wrapper
interface FloatingObjectProps {
  children: ReactNode;
  yRange?: [number, number];
  className?: string;
}

export const FloatingObject: React.FC<FloatingObjectProps> = ({
  children,
  yRange = [-14, 14],
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : yRange);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

// 9. AnimatedSectionHeading — Editorial condensed display heading on Warm Ivory or Ink Black
interface AnimatedSectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  lightMode?: boolean;
  darkSurface?: boolean;
  align?: 'left' | 'center';
  className?: string;
}

export const AnimatedSectionHeading: React.FC<AnimatedSectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  darkSurface = false,
  align = 'left',
  className = '',
}) => {
  return (
    <FadeIn
      yOffset={16}
      className={`${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-2.5 ${
            darkSurface ? 'text-[#B8C8B0]' : 'text-[#315CFF]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-balance leading-[0.96] ${
          darkSurface ? 'text-[#F3F0E8]' : 'text-[#171717]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            darkSurface ? 'text-[#D8D3C8]' : 'text-[#52504A]'
          }`}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
};
