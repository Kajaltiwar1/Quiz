
// Quiz data
const quizQuestions = [
    {
        question: "What does CPU stand for?",
        options: ["Central Process Unit", "Computer Personal Unit", "Central Processing Unit", "Central Processor Unit"],
        answer: "Central Processing Unit"
    },
    {
        question: "Which data structure operates on a Last-In, First-Out (LIFO) principle?",
        options: ["Queue", "Stack", "Linked List", "Tree"],
        answer: "Stack"
    },
    {
        question: "What is the primary function of an operating system?",
        options: ["To manage hardware and software resources", "To browse the internet", "To create documents", "To play games"],
        answer: "To manage hardware and software resources"
    },
    {
        question: "Which programming language is often used for web development and runs in the browser?",
        options: ["Python", "Java", "C++", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What is an algorithm?",
        options: ["A type of computer virus", "A step-by-step procedure for solving a problem or accomplishing a task", "A hardware component", "A programming error"],
        answer: "A step-by-step procedure for solving a problem or accomplishing a task"
    }
];

// DOM elements
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const submitButton = document.getElementById('submit-button');
const scoreDisplay = document.getElementById('score-display');
const finalScoreSpan = document.getElementById('final-score');
const totalScorePossibleSpan = document.getElementById('total-score-possible');
const restartButton = document.getElementById('restart-button');
const currentQuestionNumberSpan = document.getElementById('current-question-number');
const totalQuestionsSpan = document.getElementById('total-questions');

let currentQuestionIndex = 0;
let score = 0;
// Store user's selected answers
let userAnswers = new Array(quizQuestions.length).fill(null);

// Function to load a question
function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    questionText.textContent = question.question;
    optionsContainer.innerHTML = ''; // Clear previous options

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add(
            'option-button', 'w-full', 'text-left', 'font-medium', 'py-4', 'px-6',
            'rounded-xl', 'text-lg', 'focus:outline-none', 'focus:ring-4', 'focus:ring-blue-300'
        );
        button.setAttribute('data-option', option);
        button.addEventListener('click', selectOption);

        // Highlight selected option if already answered
        if (userAnswers[currentQuestionIndex] === option) {
            button.classList.add('selected');
        }
        optionsContainer.appendChild(button);
    });

    // Update question counter
    currentQuestionNumberSpan.textContent = currentQuestionIndex + 1;
    totalQuestionsSpan.textContent = quizQuestions.length;

    // Update button visibility and state
    prevButton.disabled = currentQuestionIndex === 0;
    prevButton.classList.toggle('opacity-70', currentQuestionIndex === 0);
    prevButton.classList.toggle('cursor-not-allowed', currentQuestionIndex === 0);

    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextButton.classList.add('hidden');
        submitButton.classList.remove('hidden');
    } else {
        nextButton.classList.remove('hidden');
        submitButton.classList.add('hidden');
    }
    scoreDisplay.classList.add('hidden'); // Hide score display when loading new question
}

// Function to handle option selection
function selectOption(event) {
    // Remove highlight from previously selected option
    document.querySelectorAll('.option-button').forEach(btn => {
        btn.classList.remove('selected');
    });

    // Add highlight to the newly selected option
    event.target.classList.add('selected');
    userAnswers[currentQuestionIndex] = event.target.getAttribute('data-option');
}

// Function to go to the next question
function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

// Function to go to the previous question
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Function to submit the quiz
function submitQuiz() {
    score = 0; // Reset score
    for (let i = 0; i < quizQuestions.length; i++) {
        if (userAnswers[i] === quizQuestions[i].answer) {
            score++;
        }
    }
    showScore();
}

// Function to display the score
function showScore() {
    document.querySelector('.quiz-container h1').classList.add('hidden'); // Hide title
    document.querySelector('.quiz-container > div:nth-child(2)').classList.add('hidden'); // Hide question counter
    document.querySelector('.question-card').classList.add('hidden'); // Hide question card
    optionsContainer.classList.add('hidden'); // Hide options
    nextButton.classList.add('hidden');
    prevButton.classList.add('hidden');
    submitButton.classList.add('hidden');

    scoreDisplay.classList.remove('hidden');
    finalScoreSpan.textContent = score;
    totalScorePossibleSpan.textContent = quizQuestions.length;
}

// Function to restart the quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers.fill(null); // Reset all answers
    document.querySelector('.quiz-container h1').classList.remove('hidden'); // Show title
    document.querySelector('.quiz-container > div:nth-child(2)').classList.remove('hidden'); // Show question counter
    document.querySelector('.question-card').classList.remove('hidden'); // Show question card
    optionsContainer.classList.remove('hidden'); // Show options
    loadQuestion();
    nextButton.classList.remove('hidden');
    prevButton.classList.remove('hidden');
    submitButton.classList.add('hidden');
    scoreDisplay.classList.add('hidden');
}

// Event Listeners
nextButton.addEventListener('click', nextQuestion);
prevButton.addEventListener('click', prevQuestion);
submitButton.addEventListener('click', submitQuiz);
restartButton.addEventListener('click', restartQuiz);

// Initial load
window.onload = loadQuestion;
