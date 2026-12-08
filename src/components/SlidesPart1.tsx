import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  Compass,
  Eye,
  Factory,
  Gauge,
  GraduationCap,
  ListChecks,
  Sprout,
  Thermometer,
  TrendingDown,
  Waves,
  Zap,
} from 'lucide-react';
import { PALETTE, PLAN_SECTIONS } from '../data/presentationData';
import {
  CalloutBanner,
  EASE_SMOOTH,
  KpiStrip,
  NumberedPoint,
  SlideFrame,
  SlideHeader,
  SlideSource,
} from './SlidePrimitives';

interface NavigationCallbackProps {
  onNavigateSlide: (slideIndex: number) => void;
}

/* -------------------------------------------------------------------------- */
/* Slide 1: Cover                                                             */
/* -------------------------------------------------------------------------- */
export const Slide01Cover: React.FC = () => {
  return (
    <SlideFrame id="slide-0" dark>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="slide-dot-pattern absolute inset-0 opacity-60" />
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [12, 16, 12] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-6 -left-6 w-36 h-36 rounded-3xl border border-[#93D5F7]/12"
        />
        <motion.div
          animate={{ y: [0, 7, 0], rotate: [-6, -11, -6] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 left-28 w-14 h-14 rounded-xl border border-[#B4A4FA]/15"
        />
        <motion.div
          animate={{ y: [0, 9, 0], rotate: [-12, -8, -12] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-8 right-12 w-32 h-32 rounded-3xl border border-[#93D5F7]/12"
        />
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [12, 7, 12] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-14 left-12 w-16 h-16 rounded-2xl border border-[#8CD4B5]/15"
        />
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [12, 17, 12] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-8 right-8 w-40 h-40 rounded-3xl border border-[#B4A4FA]/12"
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-8 sm:py-12 px-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: EASE_SMOOTH }}
          className="inline-flex items-center gap-2 rounded-full border border-[#93D5F7]/30 bg-[#182B40]/75 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#CBE7F7] uppercase mb-7"
        >
          <GraduationCap className="w-3.5 h-3.5 text-[#93D5F7]" />
          <span>SYNTHÈSE ACADÉMIQUE · 2026</span>
        </motion.div>

        <h1 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.22] tracking-tight text-white max-w-4xl [text-wrap:balance]">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_SMOOTH }}
            className="block"
          >
            Le Réchauffement Climatique Contemporain :
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.16, ease: EASE_SMOOTH }}
            className="block text-[#93D5F7] mt-1"
          >
            Bilan physique · Mécanismes causaux
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.24, ease: EASE_SMOOTH }}
            className="block text-[#F1F5F9] mt-1"
          >
            Impacts systémiques · Architecture des solutions
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.32, ease: EASE_SMOOTH }}
          className="mt-5 text-sm sm:text-base text-[#B6C7D8] font-normal max-w-2xl"
        >
          Données scientifiques consolidées jusqu&apos;en décembre 2026
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: 0.38, ease: EASE_SMOOTH }}
        className="relative z-10 mt-6 pt-5 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center"
      >
        <div>
          <div className="text-[10px] font-semibold tracking-[0.14em] text-[#8EA4B8] uppercase">
            PRÉPARÉ ET PRÉSENTÉ PAR
          </div>
          <div className="mt-1 text-sm font-bold text-white">Amir Belaid</div>
        </div>
        <div>
          <div className="text-[10px] font-semibold tracking-[0.14em] text-[#8EA4B8] uppercase">
            SOUS L&apos;ENCADREMENT DE
          </div>
          <div className="mt-1 text-sm font-semibold text-[#93D5F7]">
            l&apos;enseignante de la langue française
          </div>
        </div>
        <div>
          <div className="text-[10px] font-semibold tracking-[0.14em] text-[#8EA4B8] uppercase">
            ANNÉE SCOLAIRE
          </div>
          <div className="mt-1 text-sm font-bold text-white tabular-nums">
            2025 – 2026
          </div>
        </div>
      </motion.div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 2: Plan de la présentation                                           */
/* -------------------------------------------------------------------------- */
export const Slide02Plan: React.FC<NavigationCallbackProps> = ({
  onNavigateSlide,
}) => {
  const renderIcon = (
    name: 'thermometer' | 'factory' | 'waves' | 'zap',
    cls: string
  ) => {
    switch (name) {
      case 'thermometer':
        return <Thermometer className={cls} />;
      case 'factory':
        return <Factory className={cls} />;
      case 'waves':
        return <Waves className={cls} />;
      case 'zap':
        return <Zap className={cls} />;
    }
  };

  return (
    <SlideFrame id="slide-1">
      <div>
        <SlideHeader
          badge={<ListChecks className="w-3.5 h-3.5" />}
          title="Plan de la présentation — 4 grandes parties"
          rightMeta="Cliquer sur une carte pour accéder"
          tone="ice"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mt-2">
          {PLAN_SECTIONS.map((sec, idx) => {
            const t = PALETTE[sec.tone];
            return (
              <motion.button
                key={sec.number}
                type="button"
                data-plan-target={sec.targetSlideIndex}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.36,
                  delay: 0.06 + idx * 0.07,
                  ease: EASE_SMOOTH,
                }}
                onClick={() => onNavigateSlide(sec.targetSlideIndex)}
                className={`group relative text-left rounded-xl border p-5 sm:p-6 transition-shadow duration-150 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6F96] cursor-pointer ${t.bg} ${t.border}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-5 font-display text-4xl font-extrabold opacity-15 tabular-nums text-[#0F172A]"
                >
                  {sec.number}
                </span>

                <div className="flex items-start gap-4 pr-8">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 bg-white/80 ${t.border}`}
                  >
                    {renderIcon(sec.iconName, `w-5 h-5 ${t.text}`)}
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-[17px] font-bold text-[#0F172A] group-hover:underline decoration-1 underline-offset-4">
                      {sec.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#475569]">
                      {sec.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <SlideSource text="Navigation : flèches du clavier, boutons ci-dessous ou clic sur les rubriques du plan." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 3: Section 1 — Aspects physiques : Déséquilibre énergétique (EEI)    */
/* -------------------------------------------------------------------------- */
export const Slide03EEI: React.FC = () => {
  return (
    <SlideFrame id="slide-2">
      <div>
        <SlideHeader
          badge={1}
          title="Aspects physiques — Déséquilibre énergétique de la Terre (EEI)"
          rightMeta="OMM / ESSD 2026"
          tone="ice"
        />

        <KpiStrip
          items={[
            {
              value: '+40%',
              label: "Hausse de l'EEI depuis l'AR6 du GIEC",
              tone: 'ice',
            },
            {
              value: '×2',
              label: 'EEI doublé depuis la période 1976–1995',
              tone: 'neutral',
            },
            {
              value: '+0,38 W/m²',
              label: 'Forçage radiatif effectif (+14 %) / AR6',
              tone: 'green',
            },
            {
              value: '2,5–4°C',
              label: "Sensibilité climatique à l'équilibre (ECS)",
              tone: 'purple',
            },
          ]}
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, delay: 0.12, ease: EASE_SMOOTH }}
          className="text-[13.5px] sm:text-sm leading-relaxed text-[#334155] mb-5"
        >
          Pour la première fois, l&apos;OMM a intégré l&apos;EEI comme indicateur
          climatique clé dans son rapport 2025 sur l&apos;état du climat mondial,
          constatant qu&apos;il a atteint son{' '}
          <strong className="font-semibold text-[#0F172A]">
            niveau le plus élevé sur 65 ans d&apos;observations
          </strong>
          . Corroborée par les satellites CERES de la NASA, cette hausse traduit
          une progression du forçage radiatif effectif de{' '}
          <strong className="font-semibold text-[#0F172A]">
            +0,38 W/m² (+14 %)
          </strong>{' '}
          depuis l&apos;AR6.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.16, ease: EASE_SMOOTH }}
            className={`rounded-xl border p-5 ${PALETTE.ice.bg} ${PALETTE.ice.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#0E5D85] mb-2">
              <Eye className="w-3.5 h-3.5" />
              <span>CE QUE MESURE L&apos;EEI</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              L&apos;EEI mesure l&apos;écart net entre le{' '}
              <strong className="font-semibold text-[#0F172A]">
                rayonnement solaire absorbé
              </strong>{' '}
              et le{' '}
              <strong className="font-semibold text-[#0F172A]">
                rayonnement infrarouge renvoyé
              </strong>{' '}
              vers l&apos;espace. Un EEI positif signifie que la planète accumule
              plus d&apos;énergie qu&apos;elle n&apos;en renvoie.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.22, ease: EASE_SMOOTH }}
            className={`rounded-xl border p-5 ${PALETTE.neutral.bg} ${PALETTE.neutral.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#334155] mb-2">
              <Gauge className="w-3.5 h-3.5" />
              <span>SENSIBILITÉ CLIMATIQUE (ECS)</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              L&apos;ECS mesure le réchauffement de long terme résultant d&apos;un{' '}
              <strong className="font-semibold text-[#0F172A]">
                doublement du CO₂
              </strong>
              . Elle demeure probablement comprise entre{' '}
              <strong className="font-semibold text-[#0F172A]">
                2,5 °C et 4,0 °C
              </strong>
              , soulignant l&apos;inertie du système climatique.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideSource text="Sources : OMM, State of the Global Climate 2025 ; NASA CERES ; GIEC AR6." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 4: Section 1 — Anomalies thermiques 2024–2026 & retour d'El Niño     */
/* -------------------------------------------------------------------------- */
export const Slide04Anomalies: React.FC = () => {
  const bars = [
    {
      label: '2024 (année la plus chaude)',
      value: 1.55,
      display: '1,55 °C ▲',
      color: '#2A7FA8',
      textColor: 'text-[#0E5D85]',
    },
    {
      label: '2025 (2e ou 3e plus chaude)',
      value: 1.43,
      display: '1,43 °C',
      color: '#5B7C99',
      textColor: 'text-[#334155]',
    },
    {
      label: '2026 (moyenne jan.–sep.)',
      value: 1.47,
      display: '1,47 °C',
      color: '#2F8567',
      textColor: 'text-[#1E6B50]',
    },
    {
      label: 'Septembre 2026 (C3S)',
      value: 1.63,
      display: '1,63 °C ▲',
      color: '#6D4AFF',
      textColor: 'text-[#5A42B5]',
    },
  ];

  const maxScale = 1.8;
  const thresholdPos = (1.5 / maxScale) * 100;

  return (
    <SlideFrame id="slide-3">
      <div>
        <SlideHeader
          badge={1}
          title="Anomalies thermiques 2024–2026 & retour d'El Niño"
          rightMeta="OMM / Copernicus C3S 2026"
          tone="ice"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, delay: 0.08, ease: EASE_SMOOTH }}
          className="rounded-xl border border-[#DCE4EE] bg-[#FAFBFD] p-5 mb-5"
        >
          <div className="text-[11px] font-bold tracking-wider uppercase text-[#475569] mb-4">
            ANOMALIE DE TEMPÉRATURE MONDIALE (VS ÈRE PRÉINDUSTRIELLE 1850–1900)
          </div>

          <div className="relative space-y-3.5">
            {bars.map((b, idx) => {
              const widthPct = Math.min((b.value / maxScale) * 100, 100);
              return (
                <motion.div
                  key={b.label}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.34,
                    delay: 0.1 + idx * 0.07,
                    ease: EASE_SMOOTH,
                  }}
                  className="grid grid-cols-1 sm:grid-cols-[205px_1fr_86px] items-center gap-2 sm:gap-4"
                >
                  <span className="text-xs sm:text-[13px] text-[#334155]">
                    {b.label}
                  </span>

                  <div className="relative h-3.5 rounded-full bg-[#E6ECF3] overflow-visible">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.16 + idx * 0.08,
                        ease: EASE_SMOOTH,
                      }}
                      className="h-full rounded-full origin-left"
                      style={{
                        width: `${widthPct}%`,
                        backgroundColor: b.color,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -bottom-1 w-[2px] bg-[#6D4AFF]/75"
                      style={{ left: `${thresholdPos}%` }}
                    />
                  </div>

                  <span
                    className={`text-xs sm:text-[13px] font-bold text-right tabular-nums ${b.textColor}`}
                  >
                    {b.display}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-4 pt-3 border-t border-[#E8EEF5] text-[11.5px] text-[#64748B]">
            Repère vertical violet : seuil symbolique de{' '}
            <strong className="font-semibold text-[#5A42B5]">+1,5 °C</strong>{' '}
            (Accord de Paris). Les 12 dernières années (2015–2026) forment la
            série la plus chaude jamais enregistrée.
          </p>
        </motion.div>

        <CalloutBanner
          icon={<AlertTriangle className="w-3.5 h-3.5" />}
          title="UN « EL NIÑO » TRÈS PUISSANT S'INTENSIFIE FIN 2026"
          tone="ice"
          delay={0.22}
          body={
            <>
              Selon l&apos;OMM (novembre 2026), l&apos;épisode{' '}
              <strong className="font-semibold text-[#0F172A]">El Niño</strong>{' '}
              qui se renforce depuis août 2026 pousse déjà les températures
              mensuelles au-dessus de +1,5 °C (1,63 °C en septembre selon
              Copernicus) et devrait porter{' '}
              <strong className="font-semibold text-[#0F172A]">2027</strong>{' '}
              vers de nouveaux records thermiques et des extrêmes amplifiés.
            </>
          }
        />
      </div>

      <SlideSource text="Sources : OMM (State of the Climate Update, nov. 2026) ; Copernicus C3S (oct. 2026)." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 5: Section 1 — Concentrations GES record & budget carbone résiduel   */
/* -------------------------------------------------------------------------- */
export const Slide05Concentrations: React.FC = () => {
  return (
    <SlideFrame id="slide-4">
      <div>
        <SlideHeader
          badge={1}
          title="Concentrations de GES record & budget carbone résiduel"
          rightMeta="OMM / Global Carbon Budget 2026"
          tone="ice"
        />

        <KpiStrip
          items={[
            {
              value: '426,8 ppm',
              label: 'Concentration moyenne de CO₂ en 2025',
              tone: 'ice',
            },
            {
              value: '153 %',
              label: 'Du niveau préindustriel de 1750 (+2,8 ppm/an)',
              tone: 'purple',
            },
            {
              value: '150 GtCO₂',
              label: 'Budget carbone restant pour 1,5 °C (fin 2026)',
              tone: 'neutral',
            },
            {
              value: '< 4 ans',
              label: "Délai d'épuisement au rythme actuel",
              tone: 'green',
            },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.14, ease: EASE_SMOOTH }}
            className="rounded-xl border border-[#DCE4EE] bg-[#FAFBFD] p-5"
          >
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#475569] mb-4">
              ACCUMULATION SANS PRÉCÉDENT DES GAZ
            </div>
            <div className="space-y-3.5">
              <NumberedPoint
                num={1}
                title="CO₂ en accélération"
                description="le taux de croissance annuel a triplé depuis les années 1960 (de 0,8 à 2,4 ppm/an en moyenne décennale, et +2,8 ppm en 2025)."
                tone="ice"
                delay={0.18}
              />
              <NumberedPoint
                num={2}
                title="Méthane (CH₄) & protoxyde d'azote (N₂O)"
                description="ont également atteint des records absolus en 2025, renforçant le réchauffement à court et long terme."
                tone="purple"
                delay={0.24}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.2, ease: EASE_SMOOTH }}
            className={`rounded-xl border p-5 flex flex-col justify-center ${PALETTE.purple.bg} ${PALETTE.purple.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#5A42B5] mb-2">
              <Gauge className="w-3.5 h-3.5" />
              <span>QUASI-ÉPUISEMENT DU BUDGET 1,5 °C</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              Avec{' '}
              <strong className="font-semibold text-[#0F172A]">
                43,3 GtCO₂
              </strong>{' '}
              émises par an, le budget résiduel de{' '}
              <strong className="font-semibold text-[#0F172A]">
                150 GtCO₂
              </strong>{' '}
              pour limiter le réchauffement à 1,5 °C est virtuellement épuisé en
              moins de quatre ans. La longue durée de vie du CO₂ verrouille un
              réchauffement durable sur plusieurs siècles.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideSource text="Sources : OMM (Greenhouse Gas Bulletin, oct. 2026) ; Global Carbon Budget 2026 (nov. 2026)." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 6: Section 2 — Causes : Bilan mondial du carbone 2026 & puits        */
/* -------------------------------------------------------------------------- */
export const Slide06CarbonBudget: React.FC = () => {
  return (
    <SlideFrame id="slide-5">
      <div>
        <SlideHeader
          badge={2}
          title="Causes — Bilan mondial du carbone 2026 & puits naturels"
          rightMeta="Global Carbon Budget 2026"
          tone="purple"
        />

        <KpiStrip
          items={[
            {
              value: '38,2 Gt',
              label: 'Émissions fossiles de CO₂ en 2026 (-0,4 %)',
              tone: 'neutral',
            },
            {
              value: '43,3 Gt',
              label: 'Émissions totales CO₂ (fossiles + sols)',
              tone: 'purple',
            },
            {
              value: '~50 %',
              label: 'Part absorbée par océans et terres',
              tone: 'green',
            },
            {
              value: '+0,3 %/an',
              label: 'Croissance moyenne 2016–2025 (vs +1,7 %)',
              tone: 'ice',
            },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.14, ease: EASE_SMOOTH }}
            className={`rounded-xl border p-5 ${PALETTE.neutral.bg} ${PALETTE.neutral.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#334155] mb-2">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>UN LÉGER REPLI FOSSILE, PAS ENCORE UN PIC DURABLE</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              En 2026, les émissions fossiles reculent de{' '}
              <strong className="font-semibold text-[#0F172A]">0,4 %</strong>{' '}
              grâce au solaire, à l&apos;éolien et aux véhicules électriques
              (couvrant{' '}
              <strong className="font-semibold text-[#0F172A]">
                2/3 de la hausse de demande
              </strong>
              ) et au repli du pétrole (-1,9 %). Mais la hausse des émissions
              liées aux sols maintient le total à{' '}
              <strong className="font-semibold text-[#0F172A]">
                43,3 GtCO₂
              </strong>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.2, ease: EASE_SMOOTH }}
            className={`rounded-xl border p-5 ${PALETTE.green.bg} ${PALETTE.green.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#1E6B50] mb-2">
              <Sprout className="w-3.5 h-3.5" />
              <span>VULNÉRABILITÉ DES PUITS TERRESTRES</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              La moitié du CO₂ émis reste dans l&apos;atmosphère. Après un
              affaiblissement lors d&apos;El Niño 2023–2024, les conditions
              sèches de 2026 en{' '}
              <strong className="font-semibold text-[#0F172A]">
                Asie du Sud-Est
              </strong>{' '}
              ravivent les feux de tourbières et menacent à nouveau le puits
              terrestre.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideSource text="Sources : Global Carbon Project (Global Carbon Budget 2026, ESSD, nov. 2026) ; OMM 2026." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 7: Section 2 — Causes : Répartition sectorielle des émissions        */
/* -------------------------------------------------------------------------- */
export const Slide07Sectors: React.FC = () => {
  const sectors = [
    {
      name: 'Énergie (électricité & chaleur)',
      pct: 34,
      display: '~34 %',
      color: '#6D4AFF',
    },
    {
      name: 'Industrie (acier, ciment, chimie)',
      pct: 24,
      display: '~24 %',
      color: '#526277',
    },
    {
      name: 'Agriculture, forêts & sols (AFOLU)',
      pct: 22,
      display: '~22 %',
      color: '#2F8567',
    },
    {
      name: 'Transports (route, aérien, maritime)',
      pct: 15,
      display: '~15 %',
      color: '#2A7FA8',
    },
    {
      name: 'Bâtiments (résidentiel & tertiaire)',
      pct: 6,
      display: '~6 %',
      color: '#8B7AE8',
    },
  ];

  const maxPct = 38;

  return (
    <SlideFrame id="slide-6">
      <div>
        <SlideHeader
          badge={2}
          title="Causes — Répartition sectorielle des émissions de GES"
          rightMeta="GIEC / PNUE 2026"
          tone="purple"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, delay: 0.08, ease: EASE_SMOOTH }}
          className="rounded-xl border border-[#DCE4EE] bg-[#FAFBFD] p-5 mb-5"
        >
          <div className="text-[11px] font-bold tracking-wider uppercase text-[#475569] mb-4">
            CONTRIBUTION DES GRANDS SECTEURS AUX ÉMISSIONS MONDIALES
          </div>

          <div className="space-y-3.5">
            {sectors.map((s, idx) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.32,
                  delay: 0.1 + idx * 0.06,
                  ease: EASE_SMOOTH,
                }}
                className="grid grid-cols-1 sm:grid-cols-[240px_1fr_64px] items-center gap-2 sm:gap-4"
              >
                <span className="text-xs sm:text-[13px] text-[#334155]">
                  {s.name}
                </span>
                <div className="h-3.5 rounded-full bg-[#E6ECF3] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.14 + idx * 0.07,
                      ease: EASE_SMOOTH,
                    }}
                    className="h-full rounded-full origin-left"
                    style={{
                      width: `${(s.pct / maxPct) * 100}%`,
                      backgroundColor: s.color,
                    }}
                  />
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-right text-[#1E293B] tabular-nums">
                  {s.display}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <CalloutBanner
          icon={<Zap className="w-3.5 h-3.5" />}
          title="LE SYSTÈME ÉNERGÉTIQUE AU CŒUR DU PROBLÈME ET DE LA SOLUTION"
          tone="purple"
          delay={0.22}
          body={
            <>
              Plus des{' '}
              <strong className="font-semibold text-[#0F172A]">
                trois quarts des émissions
              </strong>{' '}
              proviennent de l&apos;énergie, de l&apos;industrie et des
              transports. L&apos;électrification des usages couplée à une
              production décarbonée constitue donc le levier de réduction le plus
              massif.
            </>
          }
        />
      </div>

      <SlideSource text="Sources : GIEC AR6 (WGIII) ; UNEP Emissions Gap Report 2026." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 8: Section 2 — Géopolitique des émissions & inégalités climatiques   */
/* -------------------------------------------------------------------------- */
export const Slide08Geopolitics: React.FC = () => {
  return (
    <SlideFrame id="slide-7">
      <div>
        <SlideHeader
          badge={2}
          title="Géopolitique des émissions & inégalités climatiques"
          rightMeta="PNUE / GCB 2026"
          tone="purple"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.1, ease: EASE_SMOOTH }}
            className="rounded-xl border border-[#DCE4EE] bg-[#FAFBFD] p-5"
          >
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#475569] mb-4">
              ASYMÉTRIE GÉOGRAPHIQUE ET SOCIALE
            </div>
            <div className="space-y-3.5">
              <NumberedPoint
                num={1}
                title="Concentration des flux"
                description="les économies industrialisées et grands émergents (Chine, États-Unis, UE, Inde) concentrent plus de 60 % des émissions annuelles."
                tone="neutral"
                delay={0.14}
              />
              <NumberedPoint
                num={2}
                title="Fracture de consommation"
                description="les 10 % les plus riches de la planète génèrent près de la moitié des émissions liées aux modes de vie."
                tone="purple"
                delay={0.2}
              />
              <NumberedPoint
                num={3}
                title="Responsabilité historique"
                description="les pays développés portent la majorité du stock cumulé de CO₂ présent dans l'atmosphère depuis 1850."
                tone="ice"
                delay={0.26}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.16, ease: EASE_SMOOTH }}
            className="rounded-xl border border-[#DCE4EE] bg-[#FAFBFD] p-5"
          >
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#475569] mb-4">
              LA DOUBLE INJUSTICE CLIMATIQUE
            </div>
            <div className="space-y-3.5">
              <NumberedPoint
                num={1}
                title="Exposition maximale"
                description="les pays en développement (Afrique, Asie du Sud, petits États insulaires) subissent les sécheresses, cyclones et submersions les plus graves."
                tone="purple"
                delay={0.2}
              />
              <NumberedPoint
                num={2}
                title="Coût du capital élevé"
                description="ces pays empruntent souvent à des taux prohibitifs, freinant leurs investissements dans le solaire et l'adaptation."
                tone="ice"
                delay={0.26}
              />
            </div>
          </motion.div>
        </div>

        <CalloutBanner
          icon={<Compass className="w-3.5 h-3.5" />}
          title="EXIGENCE D'ÉQUITÉ INTERNATIONALE"
          tone="neutral"
          delay={0.24}
          body={
            <>
              Réduire les émissions mondiales impose d&apos;allier{' '}
              <strong className="font-semibold text-[#0F172A]">
                responsabilités communes mais différenciées
              </strong>
              , financement des pertes et préjudices, et transfert de
              technologies propres vers le Sud global.
            </>
          }
        />
      </div>

      <SlideSource text="Sources : Global Carbon Budget 2026 ; UNEP Emissions Gap Report 2026 ; University of Exeter 2026." />
    </SlideFrame>
  );
};
