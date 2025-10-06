export const currency = (n: number) =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);

export const timeLeft = (end: string) => {
  const diff = new Date(end).getTime() - Date.now();
  const clamp = Math.max(diff, 0);
  const s = Math.floor(clamp / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return { d, h, m, s: sec, done: diff <= 0 };
};

export const unique = <T, K extends keyof any>(arr: T[], by: (x: T) => K) =>
  Array.from(new Map(arr.map((x) => [by(x), x])).values());
