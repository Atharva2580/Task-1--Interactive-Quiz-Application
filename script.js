const questions = [
    {
        question: "What is HTML?",
        options: ["Programming language", "Markup language", "Database", "Operating System"],
        answer: 1
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: 1
    },
    {
        question: "Which language makes webpage interactive?",
        options: ["C++", "JavaScript", "SQL", "PHP"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let userName = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const nameBox = document.getElementById("nameBox");
const quizBox = document.getElementById("quizBox");

function startQuiz() {
    userName = document.getElementById("username").value;

    if (userName === "") {
        alert("Enter your name!");
        return;
    }

    nameBox.style.display = "none";
    quizBox.style.display = "block";

    loadQuestion();
}

function loadQuestion() {
    let q = questions[currentQuestion];
    questionEl.innerHTML = "Q" + (currentQuestion + 1) + ". " + q.question;
    optionsEl.innerHTML = "";

    let optionsWithIndices = q.options.map((option, index) => ({ option, originalIndex: index }));
    let shuffledOptions = optionsWithIndices.sort(() => Math.random() - 0.5);
    
    shuffledOptions.forEach((item, index) => {
        optionsEl.innerHTML += `
            <label class="option">
                <input type="radio" name="quizOption" value="${item.originalIndex}">
                ${String.fromCharCode(65 + index)}. ${item.option}
            </label>
        `;
    });
}

nextBtn.onclick = function () {
    let selected = document.querySelector('input[name="quizOption"]:checked');

    if (!selected) {
        alert("Please select an answer!");
        return;
    }

    let answer = parseInt(selected.value);
    let correctAnswer = questions[currentQuestion].answer;

    if (answer === correctAnswer) {
        score++;
        resultEl.innerHTML = "<span style='color:green;'>Correct!</span>";
    } else {
        resultEl.innerHTML = "<span style='color:red;'>Wrong! Correct answer: " + String.fromCharCode(65 + correctAnswer) + ". " + questions[currentQuestion].options[correctAnswer] + "</span>";
    }

    currentQuestion++;
    nextBtn.style.display = "none";

    setTimeout(() => {
        resultEl.innerHTML = "";
        nextBtn.style.display = "block";
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            quizBox.innerHTML = `<h2 style='text-align: center; color: orange;'>${userName}, Your Score: ${score} / ${questions.length}</h2>`;
        }
    }, 2000);
};
