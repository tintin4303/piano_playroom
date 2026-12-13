// Teacher color palette: Microsoft Teams-style calm pastel background with solid border & bold text
export interface TeacherTheme {
  key: string;
  label: string;
  bg: string;
  border: string;
  text: string;
  dot: string;
  bgHex: string;
  borderHex: string;
  textHex: string;
  dotHex: string;
}

export const TEACHER_COLOR_PALETTE: TeacherTheme[] = [
  {
    key: 'blue',
    label: 'Cobalt Blue',
    bg: 'bg-[#EEF2FC]',
    border: 'border-[#204CB4]',
    text: 'text-[#1B3F96]',
    dot: 'bg-[#204CB4]',
    bgHex: '#DCE6FB',
    borderHex: '#204CB4',
    textHex: '#1B3F96',
    dotHex: '#204CB4',
  },
  {
    key: 'green',
    label: 'Forest Green',
    bg: 'bg-[#EDF7EE]',
    border: 'border-[#2E7D32]',
    text: 'text-[#1E5622]',
    dot: 'bg-[#2E7D32]',
    bgHex: '#DCF2DF',
    borderHex: '#2E7D32',
    textHex: '#1E5622',
    dotHex: '#2E7D32',
  },
  {
    key: 'amber',
    label: 'Warm Amber',
    bg: 'bg-[#FFF6E5]',
    border: 'border-[#D97706]',
    text: 'text-[#92400E]',
    dot: 'bg-[#D97706]',
    bgHex: '#FEF0C7',
    borderHex: '#D97706',
    textHex: '#92400E',
    dotHex: '#D97706',
  },
  {
    key: 'purple',
    label: 'Royal Purple',
    bg: 'bg-[#F3E8FF]',
    border: 'border-[#7C3AED]',
    text: 'text-[#5B21B6]',
    dot: 'bg-[#7C3AED]',
    bgHex: '#EBD9FF',
    borderHex: '#7C3AED',
    textHex: '#5B21B6',
    dotHex: '#7C3AED',
  },
  {
    key: 'rose',
    label: 'Crimson Rose',
    bg: 'bg-[#FFF1F2]',
    border: 'border-[#E11D48]',
    text: 'text-[#9F1239]',
    dot: 'bg-[#E11D48]',
    bgHex: '#FFE0E4',
    borderHex: '#E11D48',
    textHex: '#9F1239',
    dotHex: '#E11D48',
  },
  {
    key: 'teal',
    label: 'Studio Teal',
    bg: 'bg-[#F0FDFA]',
    border: 'border-[#0D9488]',
    text: 'text-[#115E59]',
    dot: 'bg-[#0D9488]',
    bgHex: '#CCFBF1',
    borderHex: '#0D9488',
    textHex: '#115E59',
    dotHex: '#0D9488',
  },
  {
    key: 'indigo',
    label: 'Deep Indigo',
    bg: 'bg-[#EEF2FF]',
    border: 'border-[#4F46E5]',
    text: 'text-[#3730A3]',
    dot: 'bg-[#4F46E5]',
    bgHex: '#E0E7FF',
    borderHex: '#4F46E5',
    textHex: '#3730A3',
    dotHex: '#4F46E5',
  },
  {
    key: 'orange',
    label: 'Tangerine',
    bg: 'bg-[#FFF7ED]',
    border: 'border-[#EA580C]',
    text: 'text-[#9A3412]',
    dot: 'bg-[#EA580C]',
    bgHex: '#FFEDD5',
    borderHex: '#EA580C',
    textHex: '#9A3412',
    dotHex: '#EA580C',
  },
  {
    key: 'cyan',
    label: 'Sky Cyan',
    bg: 'bg-[#F0F9FF]',
    border: 'border-[#0284C7]',
    text: 'text-[#075985]',
    dot: 'bg-[#0284C7]',
    bgHex: '#E0F2FE',
    borderHex: '#0284C7',
    textHex: '#075985',
    dotHex: '#0284C7',
  },
  {
    key: 'pink',
    label: 'Magenta Pink',
    bg: 'bg-[#FDF2F8]',
    border: 'border-[#DB2777]',
    text: 'text-[#9D174D]',
    dot: 'bg-[#DB2777]',
    bgHex: '#FCE7F3',
    borderHex: '#DB2777',
    textHex: '#9D174D',
    dotHex: '#DB2777',
  },
];

const DEFAULT_THEME: TeacherTheme = {
  key: 'default',
  label: 'Slate',
  bg: 'bg-[#F1F5F9]',
  border: 'border-[#64748B]',
  text: 'text-[#334155]',
  dot: 'bg-[#64748B]',
  bgHex: '#F1F5F9',
  borderHex: '#64748B',
  textHex: '#334155',
  dotHex: '#64748B',
};

export const TEACHER_THEMES: Record<string, TeacherTheme> = {
  Mozart: TEACHER_COLOR_PALETTE[0],
  Beethoven: TEACHER_COLOR_PALETTE[1],
  Chopin: TEACHER_COLOR_PALETTE[2],
  Administrator: TEACHER_COLOR_PALETTE[3],
  Default: DEFAULT_THEME,
};

function buildCustomHexTheme(hex: string): TeacherTheme {
  const normalized = hex.toUpperCase();
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);

  // Mix with white (84% white + 16% color) for clearly visible pastel card/row background
  const bgR = Math.round(255 * 0.84 + r * 0.16);
  const bgG = Math.round(255 * 0.84 + g * 0.16);
  const bgB = Math.round(255 * 0.84 + b * 0.16);

  // Darken by 35% for accessible text contrast on light tint
  const textR = Math.round(r * 0.65);
  const textG = Math.round(g * 0.65);
  const textB = Math.round(b * 0.65);

  const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase();

  return {
    key: normalized,
    label: normalized,
    bg: 'bg-[#F1F5F9]',
    border: 'border-[#64748B]',
    text: 'text-[#334155]',
    dot: 'bg-[#64748B]',
    bgHex: `#${toHex(bgR)}${toHex(bgG)}${toHex(bgB)}`,
    borderHex: normalized,
    textHex: `#${toHex(textR)}${toHex(textG)}${toHex(textB)}`,
    dotHex: normalized,
  };
}

export function isValidTeacherColor(color?: string | null): color is string {
  if (!color) return false;
  const trimmed = color.trim();
  if (TEACHER_COLOR_PALETTE.some((p) => p.key === trimmed.toLowerCase())) {
    return true;
  }
  return /^#[0-9a-fA-F]{6}$/.test(trimmed);
}

export function getTeacherTheme(teacherName: string, teacherColor?: string | null): TeacherTheme {
  if (teacherColor) {
    const trimmed = teacherColor.trim();
    const preset = TEACHER_COLOR_PALETTE.find(
      (p) => p.key === trimmed.toLowerCase() || p.dotHex.toLowerCase() === trimmed.toLowerCase()
    );
    if (preset) return preset;
    if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
      return buildCustomHexTheme(trimmed);
    }
  }

  for (const key of Object.keys(TEACHER_THEMES)) {
    if (key !== 'Default' && teacherName.toLowerCase().includes(key.toLowerCase())) {
      return TEACHER_THEMES[key];
    }
  }

  if (teacherName && teacherName.trim().length > 0) {
    let hash = 0;
    for (let i = 0; i < teacherName.length; i++) {
      hash = (hash * 31 + teacherName.charCodeAt(i)) | 0;
    }
    return TEACHER_COLOR_PALETTE[Math.abs(hash) % TEACHER_COLOR_PALETTE.length];
  }

  return DEFAULT_THEME;
}

export function pickNextTeacherColor(existingColors: (string | null | undefined)[]): string {
  const used = new Set(
    existingColors.filter(Boolean).map((c) => c!.trim().toLowerCase())
  );
  const available = TEACHER_COLOR_PALETTE.find(
    (p) => !used.has(p.key) && !used.has(p.dotHex.toLowerCase())
  );
  if (available) return available.key;
  return TEACHER_COLOR_PALETTE[existingColors.length % TEACHER_COLOR_PALETTE.length].key;
}
