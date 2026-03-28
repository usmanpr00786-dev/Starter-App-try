let currentIndex = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  answered = false;
  const q = questions[currentIndex];

  questionEl.innerText = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.innerText = option;

    btn.onclick = () => selectAnswer(btn, option, q.answer);

    optionsEl.appendChild(btn);
  });
}

function selectAnswer(btn, selected, correct) {
  if (answered) return;
  answered = true;

  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach(opt => {
    if (opt.innerText === correct) {
      opt.classList.add("correct");
    } else {
      opt.classList.add("wrong");
    }
  });

  if (selected === correct) {
    score++;
  }
}

nextBtn.onclick = () => {
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quiz-box").classList.add("hidden");
  document.getElementById("result-box").classList.remove("hidden");

  document.getElementById("score").innerText =
    `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  document.getElementById("result-box").classList.add("hidden");
  document.getElementById("quiz-box").classList.remove("hidden");
  loadQuestion();
}

loadQuestion();

