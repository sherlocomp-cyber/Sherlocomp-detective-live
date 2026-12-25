export const WIDTH = 1080;
export const HEIGHT = 1920;

// Persentase tinggi sesuai bagian 5.2 dokumen.
const SHARES = { header: 9, evidence: 24, stage: 27, chat: 17, leaderboard: 15, commands: 8 } as const;

export type Area = { y: number; h: number };

export const areas = (() => {
  let percent = 0;
  return Object.fromEntries(
    Object.entries(SHARES).map(([name, share]) => {
      const area = { y: (HEIGHT * percent) / 100, h: (HEIGHT * share) / 100 };
      percent += share;
      return [name, area];
    }),
  ) as Record<keyof typeof SHARES, Area>;
})();
