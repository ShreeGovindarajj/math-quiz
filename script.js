const quizData = [
  { question: "5 + 3 =", answer: "8" },
  { question: "10 - 6 =", answer: "4" },
  { question: "7 × 2 =", answer: "14" },
  { question: "20 ÷ 4 =", answer: "5" },
  { question: "15 + 9 =", answer: "24" }
];

const quizContainer = document.getElementById("quiz");
const resultsContainer = document.getElementById("results");
const submitButton = document.getElementById("submit");

function buildQuiz() {
  const output = quizData.map((q, index) => {
    return `
      <div class="question">
        <label>${index + 1}. ${q.question}</label><br>
        <input type="text" name="question${index}" />
      </div>
    `;
  });
  quizContainer.innerHTML = output.join("");
}

function showResults() {
  const answerInputs = quizContainer.querySelectorAll("input");
  let score = 0;
  let feedback = "";

  quizData.forEach((q, index) => {
    const userAnswer = answerInputs[index].value.trim();
    if (userAnswer === q.answer) {
      score++;
      feedback += `<p>✔️ Q${index + 1}: Correct</p>`;
    } else {
      feedback += `<p>❌ Q${index + 1}: Your answer: ${userAnswer || "Blank"}, Correct: ${q.answer}</p>`;
    }
  });

  resultsContainer.innerHTML = `
    <p>Your Score: ${score}/${quizData.length}</p>
    ${feedback}
  `;
}

buildQuiz();
submitButton.addEventListener("click", showResults);