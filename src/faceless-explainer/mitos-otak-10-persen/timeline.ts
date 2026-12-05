import { THEME } from './theme';

export const FPS = THEME.fps;
export const TOTAL_DURATION_SECONDS = 40;
export const TOTAL_DURATION_FRAMES = FPS * TOTAL_DURATION_SECONDS;

export const ASSET_BASE_PATH = 'faceless-explainer/mitos-otak-10-persen';

export type BeatId =
  | 'beat-1-hook'
  | 'beat-2-pause'
  | 'beat-3-myth-reveal'
  | 'beat-4-active-whole'
  | 'beat-5-functions'
  | 'beat-6-scan-proof'
  | 'beat-7-energy-cost'
  | 'beat-8-cta';

export interface BeatConfig {
  id: BeatId;
  label: string;
  startFrame: number;
  durationFrames: number;
  voFile?: string;
  stockFile?: string;
  keyword?: string;
  sublabel?: string;
  functionChips?: readonly string[];
}

export const BEATS: readonly BeatConfig[] = [
  {
    id: 'beat-1-hook',
    label: 'Hook 10% Otak',
    startFrame: 0,
    durationFrames: 150, // 0s - 5s
    voFile: 'vo-01-hook.mp3',
    stockFile: 'stock-brain-glow.mp4',
    keyword: '10%',
    sublabel: 'MITOS ATAU FAKTA?',
  },
  {
    id: 'beat-2-pause',
    label: 'Jeda Hening',
    startFrame: 150,
    durationFrames: 60, // 5s - 7s
    sublabel: 'CEK FAKTANYA...',
  },
  {
    id: 'beat-3-myth-reveal',
    label: 'Jawaban Mitos',
    startFrame: 210,
    durationFrames: 60, // 7s - 9s
    voFile: 'vo-02-jawaban.mp3',
    keyword: 'MITOS!',
    sublabel: 'BUKAN 10% SAJA',
  },
  {
    id: 'beat-4-active-whole',
    label: 'Seluruh Bagian Aktif',
    startFrame: 270,
    durationFrames: 180, // 9s - 15s
    voFile: 'vo-03-penjelasan.mp3',
    stockFile: 'stock-neurons.mp4',
    keyword: 'AKTIF',
    sublabel: 'SELURUH BAGIAN OTAK BEKERJA',
  },
  {
    id: 'beat-5-functions',
    label: 'Fungsi Harian',
    startFrame: 450,
    durationFrames: 180, // 15s - 21s
    stockFile: 'stock-daily-activity.mp4',
    keyword: 'TERHUBUNG',
    functionChips: ['GERAK', 'BICARA', 'INGATAN', 'EMOSI'],
  },
  {
    id: 'beat-6-scan-proof',
    label: 'Bukti Pemindaian Otak',
    startFrame: 630,
    durationFrames: 180, // 21s - 27s
    stockFile: 'stock-mri-scan.mp4',
    keyword: 'PEMINDAIAN',
    sublabel: 'TIDAK ADA AREA MENGANGGUR',
  },
  {
    id: 'beat-7-energy-cost',
    label: 'Konsumsi Energi Otak',
    startFrame: 810,
    durationFrames: 90, // 27s - 30s
    stockFile: 'stock-energy.mp4',
    keyword: 'ENERGI BESAR',
    sublabel: 'SEBANDING DENGAN PERANNYA',
  },
  {
    id: 'beat-8-cta',
    label: 'Call To Action',
    startFrame: 900,
    durationFrames: 300, // 30s - 40s
    voFile: 'vo-04-cta.mp3',
    keyword: 'PERCAYA?',
    sublabel: 'Komen "percaya"',
  },
] as const;

export const assetUrl = (fileName: string): string =>
  `${ASSET_BASE_PATH}/${fileName}`;
      
