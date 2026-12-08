export type PaletteTone = 'ice' | 'green' | 'purple' | 'neutral';

export interface ToneTokens {
  bg: string;
  border: string;
  text: string;
  badgeBg: string;
  barColor: string;
  mutedText: string;
}

export const PALETTE: Record<PaletteTone, ToneTokens> = {
  ice: {
    bg: 'bg-[#EDF5FA]',
    border: 'border-[#C6DFEE]',
    text: 'text-[#0E5D85]',
    badgeBg: 'bg-[#1D6F96]',
    barColor: '#2A7FA8',
    mutedText: 'text-[#3F6882]',
  },
  green: {
    bg: 'bg-[#EDF6F1]',
    border: 'border-[#C3DFD0]',
    text: 'text-[#1E6B50]',
    badgeBg: 'bg-[#267358]',
    barColor: '#2F8567',
    mutedText: 'text-[#426E5D]',
  },
  purple: {
    bg: 'bg-[#F3F0FA]',
    border: 'border-[#D8CEF2]',
    text: 'text-[#5A42B5]',
    badgeBg: 'bg-[#674CC4]',
    barColor: '#6D4AFF',
    mutedText: 'text-[#5F5485]',
  },
  neutral: {
    bg: 'bg-[#F2F5F8]',
    border: 'border-[#D7E0E9]',
    text: 'text-[#334155]',
    badgeBg: 'bg-[#475569]',
    barColor: '#526277',
    mutedText: 'text-[#526277]',
  },
};

export interface PlanSectionItem {
  number: number;
  title: string;
  description: string;
  targetSlideIndex: number;
  tone: PaletteTone;
  iconName: 'thermometer' | 'factory' | 'waves' | 'zap';
}

export const PLAN_SECTIONS: PlanSectionItem[] = [
  {
    number: 1,
    title: 'Aspects physiques',
    description:
      'Déséquilibre énergétique (EEI) · Anomalies thermiques 2024–2026 · Concentrations de GES record · Budget carbone résiduel',
    targetSlideIndex: 2, // Slide 3 (0-indexed)
    tone: 'ice',
    iconName: 'thermometer',
  },
  {
    number: 2,
    title: 'Causes du réchauffement',
    description:
      'Bilan mondial · Affaiblissement des puits naturels · Répartition sectorielle & géopolitique · Inégalités',
    targetSlideIndex: 5, // Slide 6
    tone: 'purple',
    iconName: 'factory',
  },
  {
    number: 3,
    title: 'Effets et impacts systémiques',
    description:
      'Océans · Cryosphère · Points de bascule (AMOC, pergélisol) · Santé · Déplacements · Risques économiques',
    targetSlideIndex: 8, // Slide 9
    tone: 'neutral',
    iconName: 'waves',
  },
  {
    number: 4,
    title: 'Trajectoires & Solutions',
    description:
      'Transition énergétique · Élimination du CO₂ (CDR) · Tarification carbone · Adaptation · COP31',
    targetSlideIndex: 11, // Slide 12
    tone: 'green',
    iconName: 'zap',
  },
];

export interface SlideNavMeta {
  index: number;
  label: string;
  section: string;
}

export const SLIDE_TITLES: SlideNavMeta[] = [
  { index: 0, label: 'Couverture', section: 'Introduction' },
  { index: 1, label: 'Plan de la présentation', section: 'Plan' },
  { index: 2, label: 'Déséquilibre énergétique (EEI)', section: 'I. Physique' },
  { index: 3, label: 'Anomalies thermiques 2024–2026', section: 'I. Physique' },
  { index: 4, label: 'Concentrations GES & budget', section: 'I. Physique' },
  { index: 5, label: 'Bilan mondial du carbone 2026', section: 'II. Causes' },
  { index: 6, label: 'Répartition sectorielle GES', section: 'II. Causes' },
  { index: 7, label: 'Géopolitique & inégalités', section: 'II. Causes' },
  { index: 8, label: 'Océans & cryosphère', section: 'III. Impacts' },
  { index: 9, label: 'Points de bascule (Tipping Points)', section: 'III. Impacts' },
  { index: 10, label: 'Impacts humains & économiques', section: 'III. Impacts' },
  { index: 11, label: 'Transition énergétique & CDR', section: 'IV. Solutions' },
  { index: 12, label: 'Gouvernance & bilan COP31', section: 'IV. Solutions' },
  { index: 13, label: 'Conclusion générale', section: 'Synthèse' },
  { index: 14, label: 'Merci pour votre attention', section: 'Clôture' },
];
