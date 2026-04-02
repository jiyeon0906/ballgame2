const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

let score = 0;
let timeLeft = 10;
let gameInterval;
let spawnInterval;

// 빵 종류
const items = [
  { name: "마카롱", emoji: "🍪", score: 1 },
  { name: "감자빵", emoji: "🥔", score: 2 },
  { name: "두쫀쿠", emoji: "🍩", score: 10 } // 보너스!
];

function startGame() {
  score = 0;
  timeLeft = 10;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;

  gameArea.innerHTML = "";

  gameInterval = setInterval(updateTime, 1000);
  spawnInterval = setInterval(spawnItem, 400); // 0.5초보다 빠르게
}

function updateTime() {
  timeLeft--;
  timeDisplay.textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(gameInterval);
    clearInterval(spawnInterval);
    alert("게임 끝! 점수: " + score);
  }
}

function spawnItem() {
  const itemData = items[Math.floor(Math.random() * items.length)];

  const item = document.createElement("div");
  item.classList.add("item");
  item.textContent = itemData.emoji;

  const x = Math.random() * 350;
  const y = Math.random() * 350;

  item.style.left = x + "px";
  item.style.top = y + "px";

  item.onclick = () => {
    score += itemData.score;
    scoreDisplay.textContent = score;
    item.remove();
  };

  gameArea.appendChild(item);

  // 0.5초 이내 자동 삭제
  setTimeout(() => {
    item.remove();
  }, 500);
}