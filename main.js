
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Close navigation after selecting a section
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});


/* =========================
   INTERACTIVE REFLECTION
========================= */

const questions = [
    {
        question: "Do you present yourself differently online compared to how you are offline?",
        options: [
            "Yes, quite differently.",
            "Sometimes.",
            "No, I'm mostly the same."
        ]
    },
    {
        question: "Have you ever hesitated to express something about your identity online?",
        options: [
            "Yes, because of how others might react.",
            "Sometimes, depending on the situation.",
            "No, I feel comfortable expressing myself."
        ]
    },
    {
        question: "Do you think gender expectations influence how people present themselves online?",
        options: [
            "Yes, definitely.",
            "Sometimes, depending on the person.",
            "Not really."
        ]
    }
];

let currentQuestion = 0;
let answers = [];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("quizOptions");
const progressElement = document.getElementById("quizProgress");
const nextButton = document.getElementById("nextButton");
const resultElement = document.getElementById("quizResult");


/* DISPLAY QUESTION */

function displayQuestion() {

    const current = questions[currentQuestion];

    progressElement.textContent =
        `QUESTION 0${currentQuestion + 1} OF 03`;

    questionElement.textContent = current.question;

    optionsElement.innerHTML = "";

    nextButton.disabled = true;

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.classList.add("quiz-option");
        button.textContent = option;

        button.addEventListener("click", () => {

            // Remove previous selection
            document.querySelectorAll(".quiz-option").forEach(btn => {
                btn.classList.remove("selected");
            });

            // Highlight selected answer
            button.classList.add("selected");

            answers[currentQuestion] = index;

            nextButton.disabled = false;

        });

        optionsElement.appendChild(button);

    });

}


/* NEXT QUESTION */

nextButton.addEventListener("click", () => {

    if (answers[currentQuestion] === undefined) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        showResult();

    }

});


/* DISPLAY REFLECTION */

function showResult() {

    questionElement.style.display = "none";
    optionsElement.style.display = "none";
    progressElement.style.display = "none";
    nextButton.style.display = "none";

    resultElement.style.display = "block";

    const yesCount = answers.filter(answer => answer === 0).length;

    let reflection = "";

    if (yesCount >= 2) {

        reflection = `
            <h3>Your answers invite a closer look.</h3>
            <p>
                Your responses suggest that online self-expression
                can involve navigating expectations and considering
                how others might perceive you.
                Think about the ways gender, social approval, and
                digital spaces influence what you choose to share.
            </p>
        `;

    } else {

        reflection = `
            <h3>Keep questioning the spaces you inhabit.</h3>
            <p>
                Your responses offer one perspective on online
                self-expression. Even when you feel comfortable
                presenting yourself online, it is worth considering
                how social expectations shape the experiences of others.
            </p>
        `;

    }

    resultElement.innerHTML = `
        ${reflection}

        <p>
            <strong>Remember:</strong> There is no single correct way
            to express your identity. Your online presence does not
            define the entirety of who you are.
        </p>

        <button class="next-button" onclick="restartQuiz()">
            Reflect Again ↻
        </button>
    `;

}


/* RESTART REFLECTION */

function restartQuiz() {

    currentQuestion = 0;
    answers = [];

    questionElement.style.display = "block";
    optionsElement.style.display = "grid";
    progressElement.style.display = "block";
    nextButton.style.display = "inline-block";

    resultElement.style.display = "none";

    displayQuestion();

}


/* INITIALIZE */

displayQuestion();
