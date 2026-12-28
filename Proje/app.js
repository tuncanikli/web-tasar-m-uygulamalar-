const gorevler = [
  { metin: "KodOda'yı keşfet", bitti: true },
  { metin: "Arkadaşını davet et", bitti: false },
  { metin: "Birlikte bir şey yap", bitti: false },
];

const liste = document.getElementById("liste");
const kalan = document.getElementById("kalan");

function ciz() {
  liste.innerHTML = "";
  gorevler.forEach((g, i) => {
    const li = document.createElement("li");
    li.className = g.bitti ? "bitti" : "";
    li.innerHTML = `<input type="checkbox" ${g.bitti ? "checked" : ""}><span></span>`;
    li.querySelector("span").textContent = g.metin;
    li.onclick = () => { g.bitti = !g.bitti; ciz(); };
    liste.append(li);
  });
  kalan.textContent = gorevler.filter(g => !g.bitti).length;
  console.log("Liste güncellendi:", gorevler.length, "görev");
}

document.getElementById("form").onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById("yeni");
  if (!input.value.trim()) return;
  gorevler.push({ metin: input.value.trim(), bitti: false });
  input.value = "";
  ciz();
};

ciz();
