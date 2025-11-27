// Powitanie
alert("Witaj w aplikacji BioKomórka!");

// ================= QUIZ =================
const quizQuestions = [
  {
    question: "Która organella odpowiada za syntezę białek?",
    options: ["Mitochondrium", "Rybosomy", "Chloroplasty", "Jądro"],
    answer: 1
  },
  {
    question: "Gdzie zachodzi fotosynteza?",
    options: ["Mitochondrium", "Chloroplasty", "Rybosomy", "Aparat Golgiego"],
    answer: 1
  },
  {
    question: "Która struktura występuje tylko w komórkach roślinnych?",
    options: ["Wakuole", "Chloroplasty", "Jądro", "Błona komórkowa"],
    answer: 1
  }
];

function loadQuiz() {
  const container = document.getElementById("quiz-container");
  if (!container) return;
  container.innerHTML = quizQuestions.map((q, i) => `
    <div class="quiz-item">
      <p><strong>${q.question}</strong></p>
      ${q.options.map((opt, j) => 
        `<button type="button" onclick="checkAnswer(${i}, ${j})">${opt}</button>`).join(" ")}
    </div>
  `).join("");
}

function checkAnswer(qIndex, optIndex) {
  const correct = quizQuestions[qIndex].answer;
  if (optIndex === correct) {
    alert("✅ Dobrze!");
  } else {
    alert("❌ Spróbuj ponownie.");
  }
}

// ================= FISZKI =================
const flashcards = [
  { term: "Plazmoliza", definition: "Utrata wody w roztworze hipertonicznym." },
  { term: "Deplazmoliza", definition: "Napływ wody w roztworze hipotonicznym." },
  { term: "Roztwór izotoniczny", definition: "Stężenie równe komórce – brak zmiany objętości." },
  { term: "Rybosomy", definition: "Organella odpowiedzialne za syntezę białek." },
  { term: "Mitochondrium", definition: "Centrum energetyczne komórki – oddychanie komórkowe." },
  { term: "Chloroplasty", definition: "Organella roślinne – fotosynteza." },
  { term: "Błona komórkowa", definition: "Dwuwarstwa lipidowa regulująca transport i ochronę komórki." }
];

function loadFlashcards() {
  const container = document.getElementById("flashcards");
  if (!container) return;
  container.innerHTML = flashcards.map((card, idx) => `
    <div class="card" data-index="${idx}" onclick="flipCard(this)">
      <p><strong>${card.term}</strong></p>
      <p class="hidden" style="display:none">${card.definition}</p>
    </div>
  `).join("");
}

function flipCard(card) {
  const hiddenText = card.querySelector(".hidden");
  if (!hiddenText) return;
  hiddenText.style.display = hiddenText.style.display === "block" ? "none" : "block";
}

// ================= MAPA KOMÓRKI =================
const organelleInfo = {
  "Jądro": "Kieruje czynnościami komórki, zawiera DNA.",
  "Mitochondrium": "Centrum energetyczne – oddychanie komórkowe.",
  "Rybosomy": "Synteza białek, brak błony.",
  "ER szorstkie": "Synteza białek, obecne rybosomy.",
  "ER gładkie": "Synteza lipidów, brak rybosomów.",
  "Aparat Golgiego": "Modyfikacja i transport białek.",
  "Chloroplasty": "Fotosynteza, obecne tylko w komórkach roślinnych.",
  "Błona komórkowa": "Dwuwarstwa lipidowa regulująca transport i ochronę komórki."
};

function loadOrganelles() {
  const container = document.getElementById("organelles");
  if (!container) return;
  container.innerHTML = Object.keys(organelleInfo)
    .map(name => `<button type="button" onclick="showInfo('${name.replace(/'/g,"\\'")}')">${name}</button>`)
    .join(" ");
}

function showInfo(name) {
  const box = document.getElementById("info-box");
  if (!box) return;
  box.innerHTML = `<strong>${name}:</strong> ${organelleInfo[name] || "Brak opisu."}`;
}

// ================= DEFINICJE =================
const definicje = [
  { temat: "Rybosomy", opis: "Organella odpowiedzialne za syntezę białek. Nie są otoczone błoną." },
  { temat: "Błona komórkowa", opis: "Dwuwarstwa lipidowa z białkami, cholesterolem i glikokaliksem. Reguluje transport i chroni komórkę." },
  { temat: "Aparat Golgiego", opis: "System błon złożony z cystern i pęcherzyków. Modyfikuje i transportuje białka." },
  { temat: "Siateczka śródplazmatyczna szorstka", opis: "Zawiera rybosomy. Miejsce syntezy białek." },
  { temat: "Siateczka śródplazmatyczna gładka", opis: "Nie zawiera rybosomów. Miejsce syntezy lipidów." },
  { temat: "Mitochondrium", opis: "Centrum energetyczne komórki. Zachodzi w nim oddychanie komórkowe." },
  { temat: "Chloroplasty", opis: "Organella roślinne odpowiedzialne za fotosyntezę. Zawierają tylakoidy i lamelle." },
  { temat: "Plazmoliza", opis: "Proces utraty wody przez komórkę w roztworze hipertonicznym. Protoplast odstaje od ściany komórkowej." },
  { temat: "Deplazmoliza", opis: "Proces odwrotny do plazmolizy. Woda wraca do komórki w roztworze hipotonicznym." },
  { temat: "Roztwór izotoniczny", opis: "Ma takie samo stężenie jak komórka. Nie zmienia jej objętości." },
  { temat: "Roztwór hipertoniczny", opis: "Ma wyższe stężenie niż komórka. Powoduje wypływ wody i skurczenie komórki." },
  { temat: "Roztwór hipotoniczny", opis: "Ma niższe stężenie niż komórka. Powoduje napływ wody i pęcznienie komórki." },
  { temat: "Ściana komórkowa roślin", opis: "Zbudowana z celulozy, pektyn i hemiceluloz." },
  { temat: "Ściana komórkowa bakterii", opis: "Zbudowana z mureiny. U Gram+ zawiera kwasy tejchojowe, u Gram− lipopolisacharydy." },
  { temat: "Komórka bakteryjna", opis: "Nie zawiera jądra. Ma błonę, cytoplazmę, ścianę komórkową i czasem wici lub rzęski." }
];

function loadDefinicje() {
  const container = document.getElementById("definicje-box");
  if (!container) return;
  container.innerHTML = definicje.map(d => `<p><strong>${d.temat}:</strong> ${d.opis}</p>`).join("");
}

// ================= Pytania otwarte =================
const pytaniaOtwarte = [
  {
    pytanie: "Wyjaśnij, czym jest plazmoliza.",
    kluczowe: ["hipertoniczny", "woda", "wakuola", "ściana komórkowa", "ciśnienie turgorowe"]
  },
  {
    pytanie: "Podaj funkcję rybosomów.",
    kluczowe: ["synteza", "białek", "brak błony"]
  },
  {
    pytanie: "Opisz budowę błony komórkowej.",
    kluczowe: ["dwuwarstwa", "lipidowa", "fosfolipidy", "białka", "cholesterol"]
  },
  {
    pytanie: "Czym różni się ER szorstkie od gładkiego?",
    kluczowe: ["rybosomy", "białka", "lipidy"]
  },
  {
    pytanie: "Wyjaśnij, czym jest deplazmoliza.",
    kluczowe: ["hipotoniczny", "woda", "ciśnienie turgorowe", "wakuola"]
  }
];

let aktualnePytanie = null;

function losujPytanie() {
  const los = Math.floor(Math.random() * pytaniaOtwarte.length);
  aktualnePytanie = pytaniaOtwarte[los];
  const pytanieBox = document.getElementById("pytanie-box");
  if (!pytanieBox) return;
  pytanieBox.innerText = aktualnePytanie.pytanie;
  document.getElementById("odpowiedz").value = "";
  document.getElementById("wynik-box").innerText = "";
}

function sprawdzOdpowiedz() {
  if (!aktualnePytanie) {
    document.getElementById("wynik-box").innerText = "Najpierw wylosuj pytanie.";
    return;
  }
  const tekst = document.getElementById("odpowiedz").value.toLowerCase();
  const trafione = aktualnePytanie.kluczowe.filter(klucz => tekst.includes(klucz));
  const procent = Math.round((trafione.length / aktualnePytanie.kluczowe.length) * 100);
  let wynik = `✅ Trafiłeś ${trafione.length} z ${aktualnePytanie.kluczowe.length} słów kluczowych (${procent}%)`;
  if (procent >= 70) wynik += " – dobra odpowiedź!";
  else wynik += " – spróbuj uzupełnić.";
  document.getElementById("wynik-box").innerText = wynik;
}

// ================= ĆWICZENIA DLA KOMÓREK =================
function sprawdzOdpowiedziZestawu(odpowiedzi, wynikElementId) {
  let wynik = "";
  odpowiedzi.forEach((el, i) => {
    const input = document.getElementById(el.id);
    const wpis = input ? input.value.toLowerCase().trim() : "";
    const trafione = el.poprawne.some(p => wpis.includes(p));
    wynik += trafione ? `✅ ${i + 1}. poprawnie\n` : `❌ ${i + 1}. błędnie – spróbuj ponownie\n`;
  });
  const el = document.getElementById(wynikElementId);
  if (el) el.innerHTML = wynik.replace(/\n/g, "<br>");
}

function sprawdzGrzybowa() {
  const odpowiedzi = [
    { id: "grzyb1", poprawne: ["jądro", "jądro komórkowe"] },
    { id: "grzyb2", poprawne: ["rybosomy","rybosom"] },
    { id: "grzyb3", poprawne: ["aparat golgiego"] },
    { id: "grzyb4", poprawne: ["siateczka śródplazmatyczna","er"] },
    { id: "grzyb5", poprawne: ["mitochondrium"] },
    { id: "grzyb6", poprawne: ["cytozol"] },
    { id: "grzyb7", poprawne: ["błona komórkowa"] },
    { id: "grzyb8", poprawne: ["wakuola", "wodniczka"] },
    { id: "grzyb9", poprawne: ["ściana komórkowa"] }
  ];
  sprawdzOdpowiedziZestawu(odpowiedzi, "wynik-grzybowa");
}

function sprawdzZwierzeca() {
  const odpowiedzi = [
    { id: "zwierze1", poprawne: ["jądro", "jądro komórkowe"] },
    { id: "zwierze2", poprawne: ["jąderko"] },
    { id: "zwierze3", poprawne: ["cytozol"] },
    { id: "zwierze4", poprawne: ["aparat golgiego"] },
    { id: "zwierze5", poprawne: ["błona komórkowa"] },
    { id: "zwierze6", poprawne: ["siateczka śródplazmatyczna szorstka","er szorstkie","er szorstkie"] },
    { id: "zwierze7", poprawne: ["rybosomy","rybosom"] },
    { id: "zwierze8", poprawne: ["siateczka śródplazmatyczna gładka","er gładkie"] },
    { id: "zwierze9", poprawne: ["mitochondrium"] },
    { id: "zwierze10", poprawne: ["lizosom"] }
  ];
  sprawdzOdpowiedziZestawu(odpowiedzi, "wynik-zwierzeca");
}

function sprawdzRoslinna() {
  const odpowiedzi = [
    { id: "roslina1", poprawne: ["peroksysom"] },
    { id: "roslina2", poprawne: ["cytoszkielet"] },
    { id: "roslina3", poprawne: ["aparat golgiego"] },
    { id: "roslina4", poprawne: ["cytozol"] },
    { id: "roslina5", poprawne: ["wakuola", "wodniczka"] },
    { id: "roslina6", poprawne: ["mitochondrium"] },
    { id: "roslina7", poprawne: ["plazmodesmy"] },
    { id: "roslina8", poprawne: ["jąderko"] },
    { id: "roslina9", poprawne: ["jądro", "jądro komórkowe"] },
    { id: "roslina10", poprawne: ["siateczka śródplazmatyczna szorstka","er szorstkie"] },
    { id: "roslina11", poprawne: ["siateczka śródplazmatyczna gładka","er gładkie"] },
    { id: "roslina12", poprawne: ["chloroplast"] },
    { id: "roslina13", poprawne: ["błona komórkowa"] },
    { id: "roslina14", poprawne: ["ściana komórkowa"] }
  ];
  sprawdzOdpowiedziZestawu(odpowiedzi, "wynik-roslinna");
}

function sprawdzBakteryjna() {
  const odpowiedzi = [
    { id: "bakteria1", poprawne: ["błona komórkowa","błona"] },
    { id: "bakteria2", poprawne: ["cytozol", "cytoplazma"] },
    { id: "bakteria3", poprawne: ["rybosomy", "rybosom"] },
    { id: "bakteria4", poprawne: ["plazmid"] },
    { id: "bakteria5", poprawne: ["fimbrie", "pilie", "pili", "pili"] },
    { id: "bakteria6", poprawne: ["ściana komórkowa", "mureina"] },
    { id: "bakteria7", poprawne: ["otoczka śluzowa", "śluzowa otoczka"] },
    { id: "bakteria8", poprawne: ["rzęska", "wici", "flagella"] },
    { id: "bakteria9", poprawne: ["genofor", "dna bakteryjne", "dna bakterii"] }
  ];
  sprawdzOdpowiedziZestawu(odpowiedzi, "wynik-bakteryjna");
}

// ================= SPRAWDZANIE PEŁNYCH DEFINICJI =================
function sprawdzPelneDefinicje() {
  const definicjeKluczowe = [
    { id: "defFull1", kluczowe: ["synteza", "białek", "brak błony"] },
    { id: "defFull2", kluczowe: ["dwuwarstwa", "lipidowa", "białka", "transport", "cholesterol", "glikokaliksem"] },
    { id: "defFull3", kluczowe: ["cystern", "pęcherzyków", "modyfikuje", "transportuje"] },
    { id: "defFull4", kluczowe: ["rybosomy", "białka", "synteza"] },
    { id: "defFull5", kluczowe: ["lipidy", "synteza", "brak rybosomów"] },
    { id: "defFull6", kluczowe: ["oddychanie", "energia", "genetyczny"] },
    { id: "defFull7", kluczowe: ["fotosynteza", "tylakoidy", "dna", "lamelle"] },
    { id: "defFull8", kluczowe: ["pory", "ściana komórkowa", "cytoplazma", "odżywcze"] },
    { id: "defFull9", kluczowe: ["celuloza", "kształt", "oddzieleniu"] },
    { id: "defFull10", kluczowe: ["wyższe", "stężenie", "komórka"] },
    { id: "defFull11", kluczowe: ["takie samo", "stężenie", "komórka"] },
    { id: "defFull12", kluczowe: ["niższe", "stężenie", "komórka"] },
    { id: "defFull13", kluczowe: ["mureina", "stabilizowana", "kwasy tejchojowe"] },
    { id: "defFull14", kluczowe: ["gruba", "mureina", "kwasy tejchojowe", "gram+"] },
    { id: "defFull15", kluczowe: ["brak jądra", "błona zewnętrzna", "cienka mureina", "wici", "rzęski"] }
  ];

  let wynik = "";
  definicjeKluczowe.forEach((el, i) => {
    const textarea = document.getElementById(el.id);
    const wpis = textarea ? textarea.value.toLowerCase() : "";
    const trafione = el.kluczowe.filter(k => wpis.includes(k));
    const procent = Math.round((trafione.length / el.kluczowe.length) * 100);
    wynik += procent >= 70
      ? `✅ ${i + 1}. dobra definicja (${procent}%)<br>`
      : `❌ ${i + 1}. brakuje kluczowych elementów (${procent}%)<br>`;
  });

  const out = document.getElementById("wynik-pelne-definicje");
  if (out) out.innerHTML = wynik;
}

// ================= INICJALIZACJA I PODPIĘCIE PRZYCISKÓW =================
document.addEventListener("DOMContentLoaded", function() {
  loadQuiz();
  loadFlashcards();
  loadOrganelles();
  loadDefinicje();

  // Pytania otwarte
  const losujBtn = document.getElementById("losuj-btn");
  if (losujBtn) losujBtn.addEventListener("click", losujPytanie);
  const sprawdzOdpBtn = document.getElementById("sprawdz-odpowiedz-btn");
  if (sprawdzOdpBtn) sprawdzOdpBtn.addEventListener("click", sprawdzOdpowiedz);

  // Sprawdzanie definicji
  const sprawdzDefBtn = document.getElementById("sprawdz-definicje-btn");
  if (sprawdzDefBtn) sprawdzDefBtn.addEventListener("click", sprawdzPelneDefinicje);

  // Ćwiczenia komórek
  const btnGrzyb = document.getElementById("sprawdz-grzybowa-btn");
  if (btnGrzyb) btnGrzyb.addEventListener("click", sprawdzGrzybowa);
  const btnZwierze = document.getElementById("sprawdz-zwierzeca-btn");
  if (btnZwierze) btnZwierze.addEventListener("click", sprawdzZwierzeca);
  const btnRoslina = document.getElementById("sprawdz-roslinna-btn");
  if (btnRoslina) btnRoslina.addEventListener("click", sprawdzRoslinna);
  const btnBakteria = document.getElementById("sprawdz-bakteryjna-btn");
  if (btnBakteria) btnBakteria.addEventListener("click", sprawdzBakteryjna);
});
