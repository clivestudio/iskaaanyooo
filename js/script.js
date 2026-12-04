// =========================
// THEME SYSTEM
// =========================

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("birthday-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");
} else {
  document.body.classList.remove("light-mode");
}

if (themeToggle) {
  themeToggle.textContent = document.body.classList.contains("light-mode")
    ? "🌙"
    : "☀️";

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "🌙" : "☀️";

    localStorage.setItem("birthday-theme", isLightMode ? "light" : "dark");
  });
}

// =========================
// PAGE NAVIGATION
// =========================

const pages = document.querySelectorAll(".page");

function showPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) return;

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  // Memulai ulang animasi halaman
  void targetPage.offsetWidth;

  targetPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// OPEN LETTER
document.getElementById("open-letter").addEventListener("click", () => {
  showPage("birthday-letter");
});

// NEXT TO GIFTS
document.getElementById("next-to-gifts").addEventListener("click", () => {
  showPage("gift-selection");
});

// GIFT SELECTION
document.getElementById("gift-flowers").addEventListener("click", () => {
  showPage("beautiful-flowers");
});

document.getElementById("gift-memories").addEventListener("click", () => {
  showPage("my-love");
});

document.getElementById("gift-game").addEventListener("click", () => {
  showPage("game-time");
});

// BACK BUTTONS
document.getElementById("back-to-gifts").addEventListener("click", () => {
  showPage("gift-selection");
});

document.getElementById("back-from-love").addEventListener("click", () => {
  showPage("gift-selection");
});

document.getElementById("back-from-game").addEventListener("click", () => {
  showPage("gift-selection");
});

// NEXT TO CLOSING
document.getElementById("next-to-closing").addEventListener("click", () => {
  showPage("closing");
});

// =========================
// HEART MATCHING GAME
// =========================

const startGameButton = document.getElementById("start-game");
const matchingGrid = document.getElementById("matching-grid");

const matchedCount = document.getElementById("matched-count");
const moveCount = document.getElementById("move-count");
const gameFinished = document.getElementById("game-finished");

const heartSymbols = ["💙", "💗", "💜", "🤍"];

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

// Mengacak urutan kartu
function shuffleCards(cards) {
  return cards.sort(() => Math.random() - 0.5);
}

// Membuat kartu permainan
function createGame() {
  matchingGrid.innerHTML = "";

  flippedCards = [];
  matchedPairs = 0;
  moves = 0;
  lockBoard = false;

  matchedCount.textContent = "0";
  moveCount.textContent = "0";
  gameFinished.hidden = true;

  const cardValues = shuffleCards([...heartSymbols, ...heartSymbols]);

  cardValues.forEach((symbol) => {
    const card = document.createElement("button");

    card.classList.add("match-card");
    card.dataset.symbol = symbol;
    card.setAttribute("aria-label", "Hidden heart");

    card.innerHTML = `
            <div class="match-card-inner">
                <div class="match-card-front">♡</div>
                <div class="match-card-back">${symbol}</div>
            </div>
        `;

    card.addEventListener("click", () => flipCard(card));

    matchingGrid.appendChild(card);
  });
}

// Membalik kartu
function flipCard(card) {
  if (
    lockBoard ||
    card.classList.contains("flipped") ||
    card.classList.contains("matched")
  ) {
    return;
  }

  card.classList.add("flipped");
  card.setAttribute("aria-label", card.dataset.symbol);

  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    moveCount.textContent = moves;

    checkMatch();
  }
}

// Memeriksa pasangan kartu
function checkMatch() {
  const [firstCard, secondCard] = flippedCards;

  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    firstCard.disabled = true;
    secondCard.disabled = true;

    matchedPairs++;
    matchedCount.textContent = matchedPairs;

    flippedCards = [];

    if (matchedPairs === 4) {
      setTimeout(() => {
        gameFinished.hidden = false;
      }, 500);
    }
  } else {
    lockBoard = true;

    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");

      firstCard.setAttribute("aria-label", "Hidden heart");
      secondCard.setAttribute("aria-label", "Hidden heart");

      flippedCards = [];
      lockBoard = false;
    }, 900);
  }
}

// Tombol Start Game
startGameButton.addEventListener("click", () => {
  createGame();
  showPage("game-result");
});

// =========================
// OPENING DECORATIONS
// =========================

const openingDecorations = document.querySelector("#opening .page-decorations");

if (openingDecorations) {
  const decorations = [
    ...openingDecorations.querySelectorAll(".flower-decoration, .butterfly"),
  ];

  const positions = [
    { left: "3%", top: "8%" },
    { right: "3%", top: "8%" },
    { left: "3%", top: "38%" },
    { right: "3%", top: "38%" },
    { left: "4%", top: "72%" },
    { right: "4%", top: "72%" },
    { left: "20%", top: "5%" },
    { right: "20%", top: "5%" },
    { left: "20%", top: "82%" },
    { right: "20%", top: "82%" },
    { left: "10%", top: "48%" },
  ];

  const shuffled = [...positions].sort(() => Math.random() - 0.5);

  decorations.forEach((item, index) => {
    const pos = shuffled[index % shuffled.length];

    item.style.left = pos.left || "auto";
    item.style.right = pos.right || "auto";
    item.style.top = pos.top || "auto";
    item.style.bottom = "auto";

    item.style.setProperty("--rotation", `${Math.random() * 30 - 15}deg`);

    item.style.animationDelay = `${index * 0.2}s`;
  });

  // RANDOM MEMORY PHOTOS
  const selectedPhotos = ["memory-19.jpg", "memory-20.jpg", "memory-21.jpg"];

  const photoPositions = [
    { left: "15%", top: "30%" },
    { right: "15%", top: "43%" },
    { left: "3%", top: "78%" },
  ];

  selectedPhotos.forEach((photo, index) => {
    const frame = document.createElement("div");
    frame.className = "memory-decoration";

    const img = document.createElement("img");
    img.src = `assets/images/memories/photos/${photo}`;
    img.alt = "Funny memory";

    frame.appendChild(img);
    openingDecorations.appendChild(frame);

    const position = photoPositions[index];

    frame.style.left = position.left || "auto";
    frame.style.right = position.right || "auto";
    frame.style.top = position.top;
    frame.style.bottom = "auto";

    frame.style.setProperty("--rotation", `${Math.random() * 20 - 10}deg`);

    frame.style.animationDelay = `${2.5 + index * 0.35}s`;
  });
}

// =========================
// COSMIC STARFIELD
// =========================

document.querySelectorAll(".page").forEach((page) => {
  const starContainer = document.createElement("div");
  starContainer.className = "stars";

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");
    star.className = "star";

    const size = Math.random() * 2 + 1;

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;

    starContainer.appendChild(star);
  }

  page.prepend(starContainer);
});

// =========================
// BACKGROUND MUSIC
// =========================

const backgroundMusic = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");

if (backgroundMusic && musicToggle) {
  backgroundMusic.volume = 0.3;

  let musicStarted = false;

  async function startMusic() {
    if (musicStarted) return;

    try {
      await backgroundMusic.play();
      musicStarted = true;
      musicToggle.textContent = "Ⅱ";
    } catch (error) {
      console.log("Musik menunggu interaksi pengguna.");
    }
  }

  // Mulai musik setelah interaksi pertama
  document.addEventListener("click", startMusic, { once: true });

  // Kontrol Play / Pause
  musicToggle.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
      try {
        await backgroundMusic.play();
        musicToggle.textContent = "Ⅱ";
        musicStarted = true;
      } catch (error) {
        console.log("Musik belum bisa diputar:", error);
      }
    } else {
      backgroundMusic.pause();
      musicToggle.textContent = "▶";
    }
  });
}
