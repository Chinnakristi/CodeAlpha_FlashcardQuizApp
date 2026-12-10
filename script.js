let cards = JSON.parse(localStorage.getItem("flashcards")) || [
  { q: "What does HTML stand for?", a: "HyperText Markup Language" },
  { q: "Which language runs natively in a web browser?", a: "JavaScript" },
  { q: "What is CSS primarily used for?", a: "Styling and designing web pages" },
  { q: "What does API stand for?", a: "Application Programming Interface" },
  { q: "Which data structure works on the LIFO principle?", a: "Stack (Last In, First Out)" },
  { q: "What does SQL stand for?", a: "Structured Query Language" },
  { q: "Which protocol is used for secure web browsing?", a: "HTTPS (HyperText Transfer Protocol Secure)" },
  { q: "What is the time complexity of Binary Search?", a: "O(log n)" },
  { q: "What does DOM stand for in web development?", a: "Document Object Model" },
  { q: "Which company developed the Android operating system?", a: "Android Inc. (later acquired by Google)" }
];

let currentIndex = 0;
let showingAnswer = false;

const flashcardBox = document.getElementById("flashcardBox");
const cardSide = document.getElementById("cardSide");
const cardText = document.getElementById("cardText");
const counterEl = document.getElementById("counter");
const toggleBtn = document.getElementById("toggleBtn");

function saveCards() {
  localStorage.setItem("flashcards", JSON.stringify(cards));
}

function renderCard() {
  if (cards.length === 0) {
    counterEl.innerText = "0 / 0";
    cardSide.innerText = "No Cards";
    cardText.innerText = "Add a new flashcard below to start studying!";
    flashcardBox.classList.remove("answer-mode");
    return;
  }

  counterEl.innerText = `${currentIndex + 1} / ${cards.length}`;
  cardSide.innerText = showingAnswer ? "Answer" : "Question";
  cardText.innerText = showingAnswer ? cards[currentIndex].a : cards[currentIndex].q;
  toggleBtn.innerText = showingAnswer ? "Show Question" : "Show Answer";

  if (showingAnswer) {
    flashcardBox.classList.add("answer-mode");
  } else {
    flashcardBox.classList.remove("answer-mode");
  }
}

toggleBtn.addEventListener("click", () => {
  if (cards.length === 0) return;
  showingAnswer = !showingAnswer;
  renderCard();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (cards.length === 0) return;
  currentIndex = (currentIndex + 1) % cards.length;
  showingAnswer = false;
  renderCard();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (cards.length === 0) return;
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  showingAnswer = false;
  renderCard();
});

document.getElementById("addBtn").addEventListener("click", () => {
  const q = document.getElementById("newQuestion").value.trim();
  const a = document.getElementById("newAnswer").value.trim();
  if (!q || !a) return alert("Please enter both question and answer.");

  cards.push({ q, a });
  saveCards();
  currentIndex = cards.length - 1;
  showingAnswer = false;
  document.getElementById("newQuestion").value = "";
  document.getElementById("newAnswer").value = "";
  renderCard();
});

document.getElementById("editBtn").addEventListener("click", () => {
  if (cards.length === 0) return;
  const newQ = prompt("Edit Question:", cards[currentIndex].q);
  const newA = prompt("Edit Answer:", cards[currentIndex].a);
  if (newQ && newA) {
    cards[currentIndex] = { q: newQ.trim(), a: newA.trim() };
    saveCards();
    renderCard();
  }
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  if (cards.length === 0) return;
  cards.splice(currentIndex, 1);
  saveCards();
  currentIndex = Math.max(0, currentIndex - 1);
  showingAnswer = false;
  renderCard();
});

renderCard();