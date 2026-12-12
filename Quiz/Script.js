const questions = [
    {
        q: "Which keyword is used to declare a variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        q: "What does the === operator check?",
        options: ["Value only", "Type only", "Value AND type", "Neither"],
        answer: 2
    },
    {
        q: "Which array method creates a NEW array without changing the original?",
        options: ["push()", "map()", "sort()", "splice()"],
        answer: 1
    },
    {
        q: "What is a closure in JavaScript?",
        options: [
            "A way to close the browser",
            "A function that remembers its outer scope",
            "An error handling technique",
            "A CSS-like selector"
        ],
        answer: 1
    },
    {
        q: "Which method converts a JavaScript object to a JSON string?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toString()"],
        answer: 1
    },
];

let current = 0, score = 0, timer, timeLeft;

function startTimer() {
    timeLeft = 15;
    document.getElementById("timer").textContent = `⏱ ${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = `⏱ ${timeLeft}s`;
        if (timeLeft <= 0) { clearInterval(timer); autoNext(); }
    }, 1000);
}

function loadQuestion() {
    clearInterval(timer);
    const q = questions[current];
    const pct = (current / questions.length) * 100;
    document.getElementById("progress").textContent = `Question ${current + 1} of ${questions.length}`;
    document.getElementById("progress-fill").style.width = pct + "%";
    document.getElementById("question").textContent = q.q;
    document.getElementById("next-btn").style.display = "none";

    const opts = document.getElementById("options");
    opts.innerHTML = q.options.map((opt, i) =>
        `<button class="option-btn" data-i="${i}">${opt}</button>`
    ).join("");

    opts.querySelectorAll(".option-btn").forEach(btn => {
        btn.addEventListener("click", () => selectAnswer(Number(btn.dataset.i)));
    });
    startTimer();
}

function selectAnswer(chosen) {
    clearInterval(timer);
    const q = questions[current];
    const btns = document.querySelectorAll(".option-btn");
    btns.forEach(b => b.disabled = true);
    btns[q.answer].classList.add("correct");
    if (chosen !== q.answer) btns[chosen].classList.add("incorrect");
    else score++;
    document.getElementById("next-btn").style.display = "block";
}

function autoNext() {
    const q = questions[current];
    const btns = document.querySelectorAll(".option-btn");
    btns.forEach(b => b.disabled = true);
    btns[q.answer].classList.add("correct");
    document.getElementById("next-btn").style.display = "block";
}

document.getElementById("next-btn").addEventListener("click", () => {
    current++;
    if (current < questions.length) { loadQuestion(); }
    else { showResult(); }
});

function showResult() {
    const pct = Math.round((score / questions.length) * 100);
    const msg = pct >= 80 ? "Excellent! &#127881;" : pct >= 60 ? "Good job! &#128077;" : "Keep practising! &#128218;";
    document.getElementById("quiz-card").innerHTML = `
    <div class="result">
      <div class="score-circle"><span>${pct}%</span></div>
      <h2>${msg}</h2>
      <p>You scored <strong>${score} out of ${questions.length}</strong></p>
      <button class="restart-btn" onclick="location.reload()">&#128257; Restart Quiz</button>
    </div>
  `;
}

loadQuestion();
