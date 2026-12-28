// Ctrl+Enter ile çalıştır, çıktı terminalde görünür
for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}

const kisi = { ad: "Yusuf", diller: ["JS", "TS", "Python"], aktif: true };
console.table(kisi);
console.warn("Bu bir uyarı örneği");
