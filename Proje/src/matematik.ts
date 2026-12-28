export function ortalama(sayilar: number[]): number {
  if (sayilar.length === 0) return 0;
  return sayilar.reduce((a, b) => a + b, 0) / sayilar.length;
}

export function asalMi(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}
