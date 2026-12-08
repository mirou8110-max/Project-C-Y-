import React from 'react';
import { motion } from 'motion/react';
import { PALETTE, PaletteTone } from '../data/presentationData';

export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SlideFrameProps {
  id?: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
  animateOnScroll?: boolean;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
  id,
  children,
  dark = false,
  className = '',
  animateOnScroll = true,
}) => {
  return (
    <motion.section
      id={id}
      data-slide-card="true"
      initial={animateOnScroll ? { opacity: 0, y: 18 } : false}
      whileInView={animateOnScroll ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.45, ease: EASE_SMOOTH }}
      className={`print-slide relative w-full rounded-2xl overflow-hidden transition-shadow duration-200 ${
        dark
          ? 'slide-dark-mesh text-white border border-[#1E334A] shadow-[0_14px_40px_rgba(11,21,34,0.22)]'
          : 'bg-white text-[#1E293B] border border-[#DCE4EE] shadow-[0_6px_26px_rgba(15,23,42,0.055)]'
      } ${className}`}
    >
      <div className="relative z-10 flex flex-col justify-between min-h-[460px] lg:aspect-video p-5 sm:p-7 lg:px-9 lg:py-7">
        {children}
      </div>
    </motion.section>
  );
};

interface SlideHeaderProps {
  badge: React.ReactNode;
  title: string;
  rightMeta: string;
  tone: PaletteTone;
}

export const SlideHeader: React.FC<SlideHeaderProps> = ({
  badge,
  title,
  rightMeta,
  tone,
}) => {
  const tokens = PALETTE[tone];
  return (
    <motion.header
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: EASE_SMOOTH }}
      className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#E6ECF3]"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white shrink-0 ${tokens.badgeBg}`}
        >
          {badge}
        </span>
        <h2 className="font-display text-base sm:text-lg lg:text-[19px] font-bold text-[#0F172A] tracking-tight leading-snug">
          {title}
        </h2>
      </div>
      <span className="text-xs font-medium text-[#64748B] whitespace-nowrap">
        {rightMeta}
      </span>
    </motion.header>
  );
};

export interface KpiItem {
  value: string;
  label: string;
  tone: PaletteTone;
}

export const KpiStrip: React.FC<{ items: KpiItem[] }> = ({ items }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
      {items.map((item, idx) => {
        const t = PALETTE[item.tone];
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -2 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.36,
              delay: 0.06 + idx * 0.06,
              ease: EASE_SMOOTH,
            }}
            className={`rounded-xl border px-4 py-3.5 text-center flex flex-col justify-center ${t.bg} ${t.border}`}
          >
            <div
              className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight tabular-nums ${t.text}`}
            >
              {item.value}
            </div>
            <div className="mt-1 text-[11px] sm:text-xs leading-snug text-[#475569]">
              {item.label}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

interface NumberedItemProps {
  num: number;
  title: string;
  description: string;
  tone: PaletteTone;
  delay?: number;
}

export const NumberedPoint: React.FC<NumberedItemProps> = ({
  num,
  title,
  description,
  tone,
  delay = 0,
}) => {
  const t = PALETTE[tone];
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.34, delay, ease: EASE_SMOOTH }}
      className="flex items-start gap-3"
    >
      <span
        className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold text-white shrink-0 mt-0.5 tabular-nums ${t.badgeBg}`}
      >
        {num}
      </span>
      <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
        <strong className="font-semibold text-[#0F172A]">{title} :</strong>{' '}
        {description}
      </p>
    </motion.div>
  );
};

interface CalloutBannerProps {
  icon?: React.ReactNode;
  title: string;
  body: React.ReactNode;
  tone: PaletteTone;
  delay?: number;
}

export const CalloutBanner: React.FC<CalloutBannerProps> = ({
  icon,
  title,
  body,
  tone,
  delay = 0.14,
}) => {
  const t = PALETTE[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38, delay, ease: EASE_SMOOTH }}
      className={`rounded-xl border px-5 py-4 ${t.bg} ${t.border}`}
    >
      <div
        className={`flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase mb-1.5 ${t.text}`}
      >
        {icon}
        <span>{title}</span>
      </div>
      <div className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
        {body}
      </div>
    </motion.div>
  );
};

export const SlideSource: React.FC<{ text: string }> = ({ text }) => (
  <motion.footer
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.35, delay: 0.18 }}
    className="mt-5 pt-2 text-right"
  >
    <p className="text-[11px] italic text-[#64748B]">{text}</p>
  </motion.footer>
);
