import { ortalama, asalMi } from "./matematik";

interface Ogrenci {
  ad: string;
  notlar: number[];
}

const sinif: Ogrenci[] = [
  { ad: "Ali", notlar: [80, 92, 75] },
  { ad: "Ayşe", notlar: [95, 88, 100] },
  { ad: "Mehmet", notlar: [60, 70, 65] },
];

for (const o of sinif) {
  console.log(`${o.ad}: ortalama ${ortalama(o.notlar).toFixed(1)}`);
}

const asallar = Array.from({ length: 50 }, (_, i) => i).filter(asalMi);
console.log("50'ye kadar asallar:", asallar);
