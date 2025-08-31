const regelsDiv = document.getElementById("regels");
const namenSectie = document.getElementById("namenSectie");
const startSpelBtn = document.getElementById("startSpelBtn");
const spelerInputs = document.querySelectorAll(".spelerInput");
const textDiv = document.getElementById("text");

// Timer element
const timerDiv = document.createElement("div");
timerDiv.style.position = "absolute";
timerDiv.style.top = "10px";
timerDiv.style.right = "10px";
timerDiv.style.fontSize = "30px";
timerDiv.style.fontWeight = "bold";
timerDiv.style.color = "white";
timerDiv.style.padding = "5px 10px";
timerDiv.style.background = "rgba(0,0,0,0.5)";
timerDiv.style.borderRadius = "5px";
timerDiv.style.display = "none";
document.body.appendChild(timerDiv);

let spelers = [];
let items = [];
let huidigeItem = 0;

// Klik op regels → ga naar spelers invoeren
regelsDiv.addEventListener("click", () => {
    regelsDiv.style.display = "none";
    namenSectie.style.display = "block";
});

// Startknop klik
startSpelBtn.addEventListener("click", () => {
    spelers = [];
    spelerInputs.forEach(input => {
        const naam = input.value.trim();
        if (naam.length > 0) {
            spelers.push(naam);
        }
    });

    if (spelers.length === 0) {
        alert("Voer minstens één speler in!");
        return;
    }

    // Vragen en opdrachten maken met random namen
    items = [
        { type: "vraag", text: `Wanneer is ${randomSpeler()} jarig?` },
        { type: "vraag", text: `Wat is het lievelingseten van ${randomSpeler()}?` },
        { type: "opdracht", text: `Raak binnen 10 seconden de kleur oranje aan!` },
        { type: "opdracht", text: `Raak binnen 10 seconden de kleur bruin aan!` },
        { type: "opdracht", text: `Raak binnen 10 seconden de kleur rood aan!` }
    ];

    items = shuffle(items);
    namenSectie.style.display = "none";

    startAftelling();
});

function randomSpeler() {
    const index = Math.floor(Math.random() * spelers.length);
    return spelers[index];
}

// Aftellen van 3 → 2 → 1 → START
function startAftelling() {
    let count = 3;
    textDiv.style.display = "block";
    textDiv.innerText = count;

    const aftelInterval = setInterval(() => {
        count--;
        if (count > 0) {
            textDiv.innerText = count;
        } else {
            clearInterval(aftelInterval);
            textDiv.innerText = "START";
            setTimeout(toonItem, 1000);
        }
    }, 1000);
}

// Toon huidige vraag/opdracht
function toonItem() {
    if (huidigeItem < items.length) {
        const item = items[huidigeItem];
        textDiv.style.display = "block";

        if (item.type === "vraag") {
            timerDiv.style.display = "none";
            textDiv.innerText = item.text;
            textDiv.onclick = () => {
                huidigeItem++;
                toonItem();
            };
        } else if (item.type === "opdracht") {
            textDiv.innerText = item.text;
            startTimer(10);
        }
    } else {
        textDiv.innerText = "Het spel is voorbij! 🎉";
        timerDiv.style.display = "none";
    }
}

// Timer functie
function startTimer(seconden) {
    let tijd = seconden;
    timerDiv.style.display = "block";
    timerDiv.innerText = tijd;

    const timerInterval = setInterval(() => {
        tijd--;
        if (tijd > 0) {
            timerDiv.innerText = tijd;
        } else {
            clearInterval(timerInterval);
            timerDiv.innerText = "TIJD!";
            textDiv.onclick = () => {
                huidigeItem++;
                toonItem();
            };
        }
    }, 1000);
}

// Shuffle functie
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}
