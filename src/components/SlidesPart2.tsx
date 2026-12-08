import React from 'react';
import { motion } from 'motion/react';
import {
  BellRing,
  Check,
  Globe,
  RefreshCw,
  Snowflake,
  Sprout,
  Waves,
  Zap,
} from 'lucide-react';
import { PALETTE, PaletteTone } from '../data/presentationData';
import {
  CalloutBanner,
  EASE_SMOOTH,
  KpiStrip,
  NumberedPoint,
  SlideFrame,
  SlideHeader,
  SlideSource,
} from './SlidePrimitives';

/* -------------------------------------------------------------------------- */
/* Slide 9: Section 3 — Impacts systémiques : Océans & cryosphère             */
/* -------------------------------------------------------------------------- */
export const Slide09Oceans: React.FC = () => {
  return (
    <SlideFrame id="slide-8">
      <div>
        <SlideHeader
          badge={3}
          title="Impacts systémiques — Océans surchauffés & fonte de la cryosphère"
          rightMeta="OMM / C3S 2026"
          tone="neutral"
        />

        <KpiStrip
          items={[
            {
              value: '90 %',
              label: "De l'excès de chaleur absorbé par les océans",
              tone: 'ice',
            },
            {
              value: '10e année',
              label: 'Consécutive de record de chaleur océanique (2026)',
              tone: 'purple',
            },
            {
              value: '5 piscines/s',
              label: 'Perte annuelle des glaciers en 2025',
              tone: 'neutral',
            },
            {
              value: 'Record',
              label: 'Niveau moyen mondial des mers en 2026',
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
            className={`rounded-xl border p-5 ${PALETTE.ice.bg} ${PALETTE.ice.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#0E5D85] mb-2">
              <Waves className="w-3.5 h-3.5" />
              <span>OCÉANS : CHALEUR, ACIDIFICATION &amp; ÉLÉVATION</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              Les océans absorbent chaque année l&apos;équivalent de{' '}
              <strong className="font-semibold text-[#0F172A]">
                18 fois la consommation énergétique humaine
              </strong>
              . En 2026, les températures marines (60°S–60°N) ont battu des
              records mensuels et l&apos;acidification s&apos;aggrave, portant
              le{' '}
              <strong className="font-semibold text-[#0F172A]">
                niveau des mers à un plus haut historique
              </strong>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.2, ease: EASE_SMOOTH }}
            className={`rounded-xl border p-5 ${PALETTE.purple.bg} ${PALETTE.purple.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#5A42B5] mb-2">
              <Snowflake className="w-3.5 h-3.5" />
              <span>CRYOSPHÈRE : BANQUISE ET GLACIERS EN RECUL</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              La banquise arctique reste proche de ses minimums historiques et
              l&apos;Antarctique a connu en 2026 son{' '}
              <strong className="font-semibold text-[#0F172A]">
                3e plus faible maximum hivernal
              </strong>
              . Le recul des glaciers réduit les réserves d&apos;eau douce, en
              baisse continue depuis 2014.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideSource text="Sources : OMM (State of the Global Climate 2025 & Update nov. 2026) ; Copernicus C3S oct. 2026." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 10: Section 3 — Points de bascule climatiques (Tipping Points)       */
/* -------------------------------------------------------------------------- */
export const Slide10TippingPoints: React.FC = () => {
  const rows: Array<{
    system: string;
    threshold: string;
    status: string;
    statusTone: PaletteTone;
    impact: string;
  }> = [
    {
      system: 'Récifs coralliens tropicaux',
      threshold: '~1,0 - 1,5 °C',
      status: 'Bascule amorcée',
      statusTone: 'purple',
      impact:
        'Mortalité de masse par blanchissement, perte de biodiversité marine.',
    },
    {
      system: 'Calotte du Groenland',
      threshold: '0,8 - 3,4 °C (centr. 1,5 °C)',
      status: 'Seuil peut-être franchi',
      statusTone: 'neutral',
      impact:
        "Rétroaction fonte-altitude ; jusqu'à +7 m de niveau marin sur des siècles.",
    },
    {
      system: 'Calotte Antarctique Ouest',
      threshold: '1,0 - 3,0 °C',
      status: 'Instabilité marine active',
      statusTone: 'ice',
      impact:
        'Retrait irréversible de bassins marins ; plusieurs mètres de hausse océanique.',
    },
    {
      system: 'Gyre subpolaire & AMOC',
      threshold: '1,1 - 3,8 °C (SPG ~1,8 °C)',
      status: 'Affaiblissement observé',
      statusTone: 'green',
      impact:
        'Perturbation des moussons, refroidissement nord-atlantique, fonte accrue.',
    },
    {
      system: 'Pergélisol & feux boréaux',
      threshold: 'Bascule locale continue',
      status: 'Dégel localisé actif',
      statusTone: 'purple',
      impact:
        'Libération de CO₂/CH₄ amplifiant le réchauffement de +20 à +30 %.',
    },
  ];

  return (
    <SlideFrame id="slide-9">
      <div>
        <SlideHeader
          badge={3}
          title="Points de bascule climatiques (Tipping Points) & rétroactions"
          rightMeta="Global Tipping Points 2025–2026"
          tone="neutral"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, delay: 0.08, ease: EASE_SMOOTH }}
          className="rounded-xl border border-[#DCE4EE] overflow-hidden mb-4"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#343F56] text-white text-[11px] sm:text-xs font-semibold">
                  <th className="py-2.5 px-3.5">Sous-système planétaire</th>
                  <th className="py-2.5 px-3.5">Seuil estimé</th>
                  <th className="py-2.5 px-3.5 text-center">État fin 2026</th>
                  <th className="py-2.5 px-3.5">Impact majeur à long terme</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECF3] text-xs sm:text-[12.5px]">
                {rows.map((r, i) => {
                  const t = PALETTE[r.statusTone];
                  return (
                    <motion.tr
                      key={r.system}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.1 + i * 0.055,
                        ease: EASE_SMOOTH,
                      }}
                      className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFD]'}
                    >
                      <td className="py-2.5 px-3.5 font-semibold text-[#0F172A]">
                        {r.system}
                      </td>
                      <td className="py-2.5 px-3.5 text-[#475569] tabular-nums whitespace-nowrap">
                        {r.threshold}
                      </td>
                      <td className="py-2.5 px-3.5 text-center">
                        <span
                          className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${t.bg} ${t.border} ${t.text}`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5 text-[#334155]">
                        {r.impact}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        <CalloutBanner
          icon={<RefreshCw className="w-3.5 h-3.5" />}
          title="EFFET DOMINO SUR LE BUDGET CARBONE"
          tone="purple"
          delay={0.25}
          body={
            <>
              Intégrer le dégel abrupt du pergélisol et les incendies réduit le
              budget carbone résiduel pour 1,5 °C d&apos;environ{' '}
              <strong className="font-semibold text-[#0F172A]">
                25 % (±12 %)
              </strong>{' '}
              et menace{' '}
              <strong className="font-semibold text-[#0F172A]">
                70 % des infrastructures arctiques
              </strong>{' '}
              d&apos;ici 2050.
            </>
          }
        />
      </div>

      <SlideSource text="Sources : University of Exeter (Global Tipping Points: Cryosphere Briefing, nov. 2026) ; UN Scientific Advisory Board (juin 2026)." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 11: Section 3 — Impacts humains : santé, déplacements & économie     */
/* -------------------------------------------------------------------------- */
export const Slide11HumanImpacts: React.FC = () => {
  return (
    <SlideFrame id="slide-10">
      <div>
        <SlideHeader
          badge={3}
          title="Impacts humains : santé, déplacements & risques économiques"
          rightMeta="OMM / ONU 2026"
          tone="neutral"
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
              SANTÉ PUBLIQUE &amp; SÉCURITÉ VITALE
            </div>
            <div className="space-y-3.5">
              <NumberedPoint
                num={1}
                title="Vagues de chaleur extrêmes"
                description="surmortalité cardiovasculaire et rénale, baisse de productivité du travail en extérieur."
                tone="purple"
                delay={0.14}
              />
              <NumberedPoint
                num={2}
                title="Sécurité alimentaire & hydrique"
                description="sécheresses prolongées (Méditerranée, Afrique de l'Est) et recul des rendements céréaliers."
                tone="neutral"
                delay={0.2}
              />
              <NumberedPoint
                num={3}
                title="Maladies vectorielles"
                description="extension géographique de la dengue et du paludisme avec la hausse des températures nocturnes."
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
              DÉPLACEMENTS &amp; VULNÉRABILITÉ ÉCONOMIQUE
            </div>
            <div className="space-y-3.5">
              <NumberedPoint
                num={1}
                title="Mobilité climatique"
                description="cyclones, inondations et submersion côtière déplacent des dizaines de millions de personnes chaque année."
                tone="ice"
                delay={0.18}
              />
              <NumberedPoint
                num={2}
                title="Coûts macroéconomiques"
                description="destruction d'infrastructures, hausse des assurances et choc sur les chaînes d'approvisionnement."
                tone="purple"
                delay={0.24}
              />
              <NumberedPoint
                num={3}
                title="Coût de l'inaction"
                description="les dommages non atténués dépassent largement le coût des investissements d'adaptation."
                tone="green"
                delay={0.3}
              />
            </div>
          </motion.div>
        </div>

        <CalloutBanner
          icon={<BellRing className="w-3.5 h-3.5" />}
          title="RÔLE VITAL DES SYSTÈMES D'ALERTE PRÉCOCE"
          tone="ice"
          delay={0.24}
          body={
            <>
              L&apos;OMM souligne en 2026 que le déploiement des systèmes
              d&apos;alerte précoce multirisques (
              <em className="italic">Early Warnings for All</em>) reste l&apos;un
              des leviers les plus efficaces pour sauver des vies face aux
              extrêmes.
            </>
          }
        />
      </div>

      <SlideSource text="Sources : OMM (State of the Climate 2026) ; UN Scientific Advisory Board 2026." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 12: Section 4 — Trajectoires & Solutions : Transition & CDR          */
/* -------------------------------------------------------------------------- */
export const Slide12Solutions: React.FC = () => {
  return (
    <SlideFrame id="slide-11">
      <div>
        <SlideHeader
          badge={4}
          title="Trajectoires & Solutions — Transition énergétique et CDR"
          rightMeta="PNUE Emissions Gap Report 2026"
          tone="green"
        />

        <KpiStrip
          items={[
            {
              value: '2,6 °C',
              label: 'Trajectoire actuelle avec les CDN en vigueur',
              tone: 'purple',
            },
            {
              value: '1,7–1,8 °C',
              label: 'Pic minimal possible avant retour à 1,5 °C (2100)',
              tone: 'neutral',
            },
            {
              value: '-18 % / -45 %',
              label: 'Baisse GES requise en 2030 et 2035 (vs 2025)',
              tone: 'green',
            },
            {
              value: '×7',
              label: 'Croissance du solaire PV vs prévisions de 2015',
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
            className={`rounded-xl border p-5 ${PALETTE.green.bg} ${PALETTE.green.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#1E6B50] mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>ACCÉLÉRER LES « POINTS DE BASCULE POSITIFS »</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              Le rapport 2026 du PNUE confirme qu&apos;il faut{' '}
              <strong className="font-semibold text-[#0F172A]">
                limiter l&apos;ampleur et la durée du dépassement
              </strong>{' '}
              de 1,5 °C. Les renouvelables ont crû{' '}
              <strong className="font-semibold text-[#0F172A]">
                3 fois plus vite
              </strong>{' '}
              que prévu (et le solaire 7 fois), permettant de tripler les EnR
              d&apos;ici 2030 et de couper rapidement le méthane.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.2, ease: EASE_SMOOTH }}
            className={`rounded-xl border p-5 ${PALETTE.purple.bg} ${PALETTE.purple.border}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#5A42B5] mb-2">
              <Sprout className="w-3.5 h-3.5" />
              <span>ÉLIMINATION DU CO₂ (CDR) : ENCADRÉE</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
              Revenir sous 1,5 °C d&apos;ici 2100 exige de développer la{' '}
              <strong className="font-semibold text-[#0F172A]">CDR</strong>{' '}
              (reforestation, tourbières, captage direct DACCS) pour compenser
              les émissions résiduelles,{' '}
              <strong className="font-semibold text-[#0F172A]">
                jamais en substitut
              </strong>{' '}
              à la sortie des énergies fossiles.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideSource text="Sources : PNUE (Emissions Gap Report 2026: The Point of Return, oct. 2026) ; Global Carbon Budget 2026." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 13: Section 4 — Gouvernance, tarification, adaptation & bilan COP31  */
/* -------------------------------------------------------------------------- */
export const Slide13Governance: React.FC = () => {
  return (
    <SlideFrame id="slide-12">
      <div>
        <SlideHeader
          badge={4}
          title="Gouvernance, tarification carbone, adaptation & bilan COP31"
          rightMeta="Antalya · Novembre 2026"
          tone="green"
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
              INSTRUMENTS ÉCONOMIQUES &amp; ADAPTATION
            </div>
            <div className="space-y-3.5">
              <NumberedPoint
                num={1}
                title="Tarification du carbone"
                description="taxes carbone et marchés de quotas (ETS) orientent les capitaux vers les technologies bas-carbone."
                tone="green"
                delay={0.14}
              />
              <NumberedPoint
                num={2}
                title="Adaptation planifiée"
                description="intégration de la hausse des mers dans l'urbanisme côtier, îlots de fraîcheur et agriculture résiliente."
                tone="ice"
                delay={0.2}
              />
              <NumberedPoint
                num={3}
                title="Prudence géo-ingénierie"
                description="la science déconseille la géo-ingénierie solaire faute de gouvernance internationale et face aux risques."
                tone="purple"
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
              COP31 À ANTALYA (9–22 NOVEMBRE 2026)
            </div>
            <div className="space-y-3.5">
              <NumberedPoint
                num={1}
                title="Gouvernance partagée"
                description="présidée par la Turquie (Murat Kurum) avec l'Australie (Chris Bowen) aux négociations."
                tone="neutral"
                delay={0.18}
              />
              <NumberedPoint
                num={2}
                title="Blocage politique"
                description="échec du « Pacte d'Antalya », révélant les tensions sur la sortie des fossiles et le financement."
                tone="purple"
                delay={0.24}
              />
              <NumberedPoint
                num={3}
                title="Avancées formelles"
                description="décisions sur l'adaptation, la transition juste et le maintien des travaux finance jusqu'en 2028."
                tone="green"
                delay={0.3}
              />
            </div>
          </motion.div>
        </div>

        <CalloutBanner
          icon={<Globe className="w-3.5 h-3.5" />}
          title="ENSEIGNEMENT CLÉ DE LA COP31"
          tone="green"
          delay={0.24}
          body={
            <>
              Malgré la lenteur du consensus onusien, la dynamique réelle se
              joue désormais dans{' '}
              <strong className="font-semibold text-[#0F172A]">
                l&apos;exécution nationale
              </strong>
              , la baisse des coûts technologiques et la coopération financière
              Nord-Sud.
            </>
          }
        />
      </div>

      <SlideSource text="Sources : CCNUCC (COP31 Antalya, nov. 2026) ; Carbon Brief (nov. 2026) ; Global Tipping Points Briefing 2026." />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 14: Conclusion générale — Synthèse et impératif d'action             */
/* -------------------------------------------------------------------------- */
export const Slide14Conclusion: React.FC = () => {
  const blocks: Array<{
    num: number;
    title: string;
    body: React.ReactNode;
    tone: PaletteTone;
  }> = [
    {
      num: 1,
      title: 'Un diagnostic physique sans équivoque',
      tone: 'ice',
      body: (
        <>
          Avec un{' '}
          <strong className="font-semibold text-[#0F172A]">
            déséquilibre énergétique (EEI)
          </strong>{' '}
          record, une concentration de CO₂ à{' '}
          <strong className="font-semibold text-[#0F172A]">426,8 ppm</strong> et
          des températures moyennes avoisinant{' '}
          <strong className="font-semibold text-[#0F172A]">+1,5 °C</strong> sous
          l&apos;effet des GES et d&apos;El Niño 2026, le réchauffement est
          rapide, mesurable et d&apos;origine anthropique.
        </>
      ),
    },
    {
      num: 2,
      title: 'Une fenêtre décisive entre 2026 et 2035',
      tone: 'purple',
      body: (
        <>
          Le budget carbone pour 1,5 °C sans dépassement est quasi épuisé (
          <strong className="font-semibold text-[#0F172A]">150 GtCO₂</strong>).
          Chaque dixième de degré compte pour limiter les{' '}
          <strong className="font-semibold text-[#0F172A]">
            points de bascule
          </strong>{' '}
          : il faut réduire les émissions de{' '}
          <strong className="font-semibold text-[#0F172A]">
            45 % d&apos;ici 2035
          </strong>{' '}
          et accélérer le solaire, l&apos;éolien et l&apos;électrification.
        </>
      ),
    },
    {
      num: 3,
      title: 'Allier science, justice climatique et coopération',
      tone: 'green',
      body: (
        <>
          Si la COP31 d&apos;Antalya rappelle la fragilité du multilatéralisme,
          les solutions techniques existent. Réussir la transition exige
          d&apos;associer{' '}
          <strong className="font-semibold text-[#0F172A]">
            décarbonation massive
          </strong>
          , adaptation des territoires vulnérables et{' '}
          <strong className="font-semibold text-[#0F172A]">
            solidarité financière internationale
          </strong>
          .
        </>
      ),
    },
  ];

  return (
    <SlideFrame id="slide-13">
      <div>
        <SlideHeader
          badge={<Check className="w-3.5 h-3.5" />}
          title="Conclusion générale — Synthèse et impératif d'action"
          rightMeta="Amir Belaid · 2026"
          tone="green"
        />

        <div className="space-y-4">
          {blocks.map((b, idx) => {
            const t = PALETTE[b.tone];
            return (
              <motion.div
                key={b.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.36,
                  delay: 0.08 + idx * 0.08,
                  ease: EASE_SMOOTH,
                }}
                className={`rounded-xl border px-5 py-4 flex items-start gap-4 ${t.bg} ${t.border}`}
              >
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white shrink-0 mt-0.5 tabular-nums ${t.badgeBg}`}
                >
                  {b.num}
                </span>
                <div>
                  <h3
                    className={`font-display text-sm sm:text-[15px] font-bold mb-1 ${t.text}`}
                  >
                    {b.title}
                  </h3>
                  <p className="text-[13px] sm:text-sm leading-relaxed text-[#334155]">
                    {b.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <SlideSource text="Synthèse finale — Amir Belaid · Année scolaire 2025–2026" />
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 15: Merci / Closing Slide                                            */
/* -------------------------------------------------------------------------- */
export const Slide15Closing: React.FC<{
  onNavigateSlide: (slideIndex: number) => void;
}> = ({ onNavigateSlide }) => {
  return (
    <SlideFrame id="slide-14" dark>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="slide-dot-pattern absolute inset-0 opacity-60" />
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [12, 16, 12] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-6 -left-6 w-36 h-36 rounded-3xl border border-[#93D5F7]/12"
        />
        <motion.div
          animate={{ y: [0, 8, 0], rotate: [-12, -8, -12] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 right-14 w-28 h-28 rounded-3xl border border-[#B4A4FA]/12"
        />
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [12, 7, 12] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-14 left-16 w-16 h-16 rounded-2xl border border-[#8CD4B5]/15"
        />
        <motion.div
          animate={{ y: [0, 9, 0], rotate: [12, 17, 12] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-8 right-8 w-36 h-36 rounded-3xl border border-[#93D5F7]/12"
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: EASE_SMOOTH }}
          className="inline-flex items-center gap-2 rounded-full border border-[#8CD4B5]/35 bg-[#182B40]/75 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#CBE7F7] uppercase mb-7"
        >
          <Check className="w-3.5 h-3.5 text-[#8CD4B5]" />
          <span>FIN DE LA PRÉSENTATION · 2026</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.08, ease: EASE_SMOOTH }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]"
        >
          Merci pour votre{' '}
          <span className="text-[#93D5F7]">attention !</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, delay: 0.16, ease: EASE_SMOOTH }}
          className="mt-4 text-sm sm:text-base text-[#B6C7D8]"
        >
          Place aux questions, échanges et commentaires
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, delay: 0.22, ease: EASE_SMOOTH }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 no-print"
        >
          <button
            type="button"
            data-plan-target="1"
            onClick={() => onNavigateSlide(1)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 hover:bg-white/15 px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Revoir le plan</span>
          </button>
          <button
            type="button"
            data-plan-target="0"
            onClick={() => onNavigateSlide(0)}
            className="inline-flex items-center gap-2 rounded-full border border-[#93D5F7]/35 bg-[#1D6F96]/35 hover:bg-[#1D6F96]/55 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#E0F2FE] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Retour au début</span>
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.38, delay: 0.28, ease: EASE_SMOOTH }}
        className="relative z-10 mt-6 pt-5 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center"
      >
        <div>
          <div className="text-[10px] font-semibold tracking-[0.14em] text-[#8EA4B8] uppercase">
            PRÉSENTÉ PAR
          </div>
          <div className="mt-1 text-sm font-bold text-white">Amir Belaid</div>
        </div>
        <div>
          <div className="text-[10px] font-semibold tracking-[0.14em] text-[#8EA4B8] uppercase">
            REMERCIEMENTS À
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
