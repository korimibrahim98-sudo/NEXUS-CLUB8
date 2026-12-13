/* =========================================
   NEXUS CLUB QUEST
   Interactive Quiz Engine
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // -------------------------------------
    // SETTINGS
    // -------------------------------------

    const TOTAL_QUESTIONS = 20;

    const levelSettings = {
        easy: {
            label: "EASY CHALLENGE",
            time: 30,
            points: 5,
            multiplier: 1
        },
        medium: {
            label: "MEDIUM CHALLENGE",
            time: 25,
            points: 10,
            multiplier: 1.5
        },
        hard: {
            label: "HARD CHALLENGE",
            time: 20,
            points: 15,
            multiplier: 2
        }
    };

    // -------------------------------------
    // QUESTION BANK
    // Questions are mixed from all categories.
    // The selected level controls timer and XP.
    // -------------------------------------

    const questionBank = [
        {
            category: "PROGRAMMING",
            level: "easy",
            question: "Which language is mainly used to structure the content of a web page?",
            options: ["CSS", "HTML", "Python", "SQL"],
            answer: 1,
            explanation: "HTML stands for HyperText Markup Language. It defines the structure and content of web pages."
        },
        {
            category: "PROGRAMMING",
            level: "easy",
            question: "What does CSS stand for?",
            options: [
                "Computer Style System",
                "Creative Styling Software",
                "Cascading Style Sheets",
                "Colorful Style Syntax"
            ],
            answer: 2,
            explanation: "CSS means Cascading Style Sheets. It controls the appearance and layout of web pages."
        },
        {
            category: "PROGRAMMING",
            level: "easy",
            question: "Which symbol is commonly used to end a statement in JavaScript?",
            options: [";", "#", "@", "&"],
            answer: 0,
            explanation: "A semicolon can be used to terminate a JavaScript statement."
        },
        {
            category: "PROGRAMMING",
            level: "medium",
            question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
            options: ["const", "let", "static", "define"],
            answer: 1,
            explanation: "The let keyword declares a block-scoped variable that can be reassigned."
        },
        {
            category: "PROGRAMMING",
            level: "medium",
            question: "What is the result of 10 % 3 in most programming languages?",
            options: ["3", "1", "0", "3.33"],
            answer: 1,
            explanation: "The modulo operator % returns the remainder. 10 divided by 3 leaves a remainder of 1."
        },
        {
            category: "PROGRAMMING",
            level: "hard",
            question: "Which data structure follows the LIFO principle?",
            options: ["Queue", "Stack", "Linked List", "Graph"],
            answer: 1,
            explanation: "A Stack follows Last In, First Out. The last inserted item is the first one removed."
        },

        {
            category: "ROBOTICS",
            level: "easy",
            question: "What is the main function of a sensor in a robot?",
            options: [
                "To detect information from the environment",
                "To display websites",
                "To store passwords",
                "To compile code"
            ],
            answer: 0,
            explanation: "Sensors collect information such as distance, light, temperature, or movement."
        },
        {
            category: "ROBOTICS",
            level: "easy",
            question: "Which component can help a robot move?",
            options: ["Motor", "Monitor", "Keyboard", "Printer"],
            answer: 0,
            explanation: "Motors convert electrical energy into movement and are commonly used in robots."
        },
        {
            category: "ROBOTICS",
            level: "medium",
            question: "What is Arduino commonly used for?",
            options: [
                "Editing professional videos",
                "Building electronic prototypes",
                "Creating database servers",
                "Designing websites only"
            ],
            answer: 1,
            explanation: "Arduino is an electronics platform used for prototyping interactive projects."
        },
        {
            category: "ROBOTICS",
            level: "medium",
            question: "Which sensor is commonly used to measure distance using sound waves?",
            options: [
                "Temperature sensor",
                "Ultrasonic sensor",
                "Light sensor",
                "Humidity sensor"
            ],
            answer: 1,
            explanation: "An ultrasonic sensor estimates distance by sending sound waves and measuring their return time."
        },
        {
            category: "ROBOTICS",
            level: "hard",
            question: "What does PWM commonly control in a robotics project?",
            options: [
                "The physical size of a sensor",
                "Motor speed or LED brightness",
                "The programming language",
                "The Wi-Fi password"
            ],
            answer: 1,
            explanation: "Pulse Width Modulation controls average power, often used for motor speed and LED brightness."
        },
        {
            category: "ROBOTICS",
            level: "hard",
            question: "What is a closed-loop control system?",
            options: [
                "A system that never uses sensors",
                "A system that uses feedback to adjust its behavior",
                "A system that only works offline",
                "A system without a controller"
            ],
            answer: 1,
            explanation: "A closed-loop system measures its output and uses feedback to correct differences from the target."
        },

        {
            category: "ARTIFICIAL INTELLIGENCE",
            level: "easy",
            question: "What does AI stand for?",
            options: [
                "Automated Internet",
                "Artificial Intelligence",
                "Advanced Interface",
                "Applied Information"
            ],
            answer: 1,
            explanation: "AI stands for Artificial Intelligence, a field focused on creating systems that perform tasks associated with human intelligence."
        },
        {
            category: "ARTIFICIAL INTELLIGENCE",
            level: "easy",
            question: "Which of these is an example of an AI application?",
            options: [
                "A basic light switch",
                "A voice assistant",
                "A regular pencil",
                "A paper notebook"
            ],
            answer: 1,
            explanation: "Voice assistants use AI techniques such as speech recognition and language processing."
        },
        {
            category: "ARTIFICIAL INTELLIGENCE",
            level: "medium",
            question: "What is Machine Learning?",
            options: [
                "A way for systems to learn patterns from data",
                "A type of computer monitor",
                "A method of printing documents",
                "A programming keyboard"
            ],
            answer: 0,
            explanation: "Machine Learning allows systems to identify patterns in data and make predictions or decisions."
        },
        {
            category: "ARTIFICIAL INTELLIGENCE",
            level: "medium",
            question: "What is a dataset?",
            options: [
                "A collection of data",
                "A computer processor",
                "A network cable",
                "A programming error"
            ],
            answer: 0,
            explanation: "A dataset is an organized collection of data used for analysis, training, or testing."
        },
        {
            category: "ARTIFICIAL INTELLIGENCE",
            level: "hard",
            question: "What is overfitting in Machine Learning?",
            options: [
                "A model performs well on new data",
                "A model memorizes training data and performs poorly on unseen data",
                "A model has no training data",
                "A model runs without a processor"
            ],
            answer: 1,
            explanation: "Overfitting happens when a model learns training details too closely and fails to generalize to new data."
        },
        {
            category: "ARTIFICIAL INTELLIGENCE",
            level: "hard",
            question: "What is the main purpose of a validation dataset?",
            options: [
                "To tune and evaluate model choices during development",
                "To replace the operating system",
                "To store source code only",
                "To increase screen resolution"
            ],
            answer: 0,
            explanation: "Validation data helps compare model settings and guide development without using the final test set."
        },

        {
            category: "COMPUTER SCIENCE",
            level: "easy",
            question: "What does CPU stand for?",
            options: [
                "Central Processing Unit",
                "Computer Personal Utility",
                "Core Program Upload",
                "Central Power User"
            ],
            answer: 0,
            explanation: "The CPU is the Central Processing Unit. It executes instructions and performs core processing tasks."
        },
        {
            category: "COMPUTER SCIENCE",
            level: "easy",
            question: "Which of these is an operating system?",
            options: ["HTML", "Windows", "Python", "Bluetooth"],
            answer: 1,
            explanation: "Windows is an operating system that manages computer hardware and software resources."
        },
        {
            category: "COMPUTER SCIENCE",
            level: "medium",
            question: "What is the main purpose of a database?",
            options: [
                "To organize and store data",
                "To cool down a processor",
                "To increase monitor size",
                "To replace the keyboard"
            ],
            answer: 0,
            explanation: "A database stores and organizes information so it can be accessed, managed, and updated."
        },
        {
            category: "COMPUTER SCIENCE",
            level: "medium",
            question: "What does HTTP mainly define?",
            options: [
                "A communication protocol for the web",
                "A programming language",
                "A graphics card",
                "A database table"
            ],
            answer: 0,
            explanation: "HTTP is a protocol used for communication between web clients and servers."
        },
        {
            category: "COMPUTER SCIENCE",
            level: "hard",
            question: "Which SQL command is used to retrieve data from a table?",
            options: ["DELETE", "UPDATE", "SELECT", "DROP"],
            answer: 2,
            explanation: "SELECT is used to query and retrieve data from one or more database tables."
        },
        {
            category: "COMPUTER SCIENCE",
            level: "hard",
            question: "What is the main purpose of encryption?",
            options: [
                "To compress every file",
                "To protect information by converting it into an unreadable form without the key",
                "To make a computer faster",
                "To remove all network connections"
            ],
            answer: 1,
            explanation: "Encryption transforms readable information into protected ciphertext that requires the correct key to recover."
        },

        {
            category: "LOGIC & PROBLEM SOLVING",
            level: "easy",
            question: "What comes next in this sequence: 2, 4, 6, 8, ...?",
            options: ["9", "10", "12", "14"],
            answer: 1,
            explanation: "The sequence increases by 2 each time, so the next number is 10."
        },
        {
            category: "LOGIC & PROBLEM SOLVING",
            level: "easy",
            question: "If all robots are machines, and R1 is a robot, what can we conclude?",
            options: [
                "R1 is a machine",
                "R1 is a human",
                "All machines are robots",
                "No conclusion is possible"
            ],
            answer: 0,
            explanation: "If every robot belongs to the group of machines, then R1 is a machine."
        },
        {
            category: "LOGIC & PROBLEM SOLVING",
            level: "medium",
            question: "What is the time complexity of checking every item once in an array of n items?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            answer: 2,
            explanation: "A single pass checks n items, so the time complexity is O(n)."
        },
        {
            category: "LOGIC & PROBLEM SOLVING",
            level: "medium",
            question: "A program repeats a task 5 times. Which programming structure is most suitable?",
            options: ["Loop", "Comment", "Variable declaration only", "CSS selector"],
            answer: 0,
            explanation: "A loop repeats a block of instructions a specified number of times or while a condition is true."
        },
        {
            category: "LOGIC & PROBLEM SOLVING",
            level: "hard",
            question: "Which algorithm design technique solves a problem by dividing it into smaller subproblems?",
            options: [
                "Random guessing",
                "Divide and Conquer",
                "Manual formatting",
                "Linear styling"
            ],
            answer: 1,
            explanation: "Divide and Conquer breaks a problem into smaller subproblems, solves them, and combines their results."
        },
        {
            category: "LOGIC & PROBLEM SOLVING",
            level: "hard",
            question: "If an algorithm's input size doubles and its operations grow approximately four times, which complexity is most likely?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            answer: 3,
            explanation: "For O(n²), doubling n multiplies the number of operations by about four."
        }
    ];

    // -------------------------------------
    // ELEMENTS
    // -------------------------------------

    const screens = {
        intro: document.getElementById("introScreen"),
        level: document.getElementById("levelScreen"),
        quiz: document.getElementById("quizScreen"),
        result: document.getElementById("resultScreen"),
        review: document.getElementById("reviewScreen")
    };

    const startQuestBtn = document.getElementById("startQuestBtn");
    const backToIntroBtn = document.getElementById("backToIntroBtn");
    const levelCards = document.querySelectorAll(".level-card");

    const currentQuestionNumber = document.getElementById("currentQuestionNumber");
    const timerValue = document.getElementById("timerValue");
    const quizTimer = document.getElementById("quizTimer");
    const quizLevelLabel = document.getElementById("quizLevelLabel");
    const quizProgressFill = document.getElementById("quizProgressFill");

    const questionCategory = document.getElementById("questionCategory");
    const questionDifficulty = document.getElementById("questionDifficulty");
    const questionIndex = document.getElementById("questionIndex");
    const questionText = document.getElementById("questionText");
    const questionHint = document.getElementById("questionHint");
    const answersGrid = document.getElementById("answersGrid");

    const answerFeedback = document.getElementById("answerFeedback");
    const feedbackIcon = document.getElementById("feedbackIcon");
    const feedbackTitle = document.getElementById("feedbackTitle");
    const feedbackText = document.getElementById("feedbackText");

    const nextQuestionBtn = document.getElementById("nextQuestionBtn");
    const liveXP = document.getElementById("liveXP");
    const quitQuestBtn = document.getElementById("quitQuestBtn");

    const finalScore = document.getElementById("finalScore");
    const resultTitle = document.getElementById("resultTitle");
    const resultMessage = document.getElementById("resultMessage");
    const resultMedal = document.getElementById("resultMedal");
    const resultRank = document.getElementById("resultRank");

    const correctCount = document.getElementById("correctCount");
    const wrongCount = document.getElementById("wrongCount");
    const accuracyValue = document.getElementById("accuracyValue");
    const totalXP = document.getElementById("totalXP");

    const playAgainBtn = document.getElementById("playAgainBtn");
    const reviewAnswersBtn = document.getElementById("reviewAnswersBtn");
    const returnHomeBtn = document.getElementById("returnHomeBtn");
    const reviewList = document.getElementById("reviewList");
    const reviewHomeBtn = document.getElementById("reviewHomeBtn");

    // -------------------------------------
    // GAME STATE
    // -------------------------------------

    let selectedLevel = "easy";
    let quizQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let xp = 0;
    let correctAnswers = 0;
    let wrongAnswers = 0;
    let timeLeft = 30;
    let timerInterval = null;
    let questionLocked = false;
    let answerHistory = [];

    // -------------------------------------
    // SCREEN CONTROL
    // -------------------------------------

    function showScreen(screenName) {
        Object.values(screens).forEach(screen => {
            screen.classList.remove("active");
        });

        screens[screenName].classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // -------------------------------------
    // SHUFFLE
    // -------------------------------------

    function shuffleArray(array) {
        const copy = [...array];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy;
    }

    // -------------------------------------
    // START FLOW
    // -------------------------------------

    startQuestBtn.addEventListener("click", () => {
        showScreen("level");
    });

    backToIntroBtn.addEventListener("click", () => {
        showScreen("intro");
    });

    levelCards.forEach(card => {
        card.addEventListener("click", () => {
            selectedLevel = card.dataset.level;
            startGame();
        });
    });

    function startGame() {
        const settings = levelSettings[selectedLevel];

        quizQuestions = shuffleArray(questionBank).slice(0, TOTAL_QUESTIONS);

        currentIndex = 0;
        score = 0;
        xp = 0;
        correctAnswers = 0;
        wrongAnswers = 0;
        answerHistory = [];

        quizLevelLabel.textContent = settings.label;
        liveXP.textContent = "0";

        showScreen("quiz");
        renderQuestion();
    }

    // -------------------------------------
    // TIMER
    // -------------------------------------

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function startTimer() {
        stopTimer();

        const settings = levelSettings[selectedLevel];
        timeLeft = settings.time;

        timerValue.textContent = timeLeft;
        quizTimer.classList.remove("timer-warning");

        timerInterval = setInterval(() => {
            timeLeft--;
            timerValue.textContent = timeLeft;

            if (timeLeft <= 8) {
                quizTimer.classList.add("timer-warning");
            }

            if (timeLeft <= 0) {
                stopTimer();
                handleTimeout();
            }
        }, 1000);
    }

    // -------------------------------------
    // RENDER QUESTION
    // -------------------------------------

    function renderQuestion() {
        stopTimer();
        questionLocked = false;

        const question = quizQuestions[currentIndex];

        if (!question) {
            finishGame();
            return;
        }

        const questionNumber = currentIndex + 1;

        currentQuestionNumber.textContent = String(questionNumber).padStart(2, "0");
        questionIndex.textContent = `QUESTION ${String(questionNumber).padStart(2, "0")}`;

        questionCategory.textContent = question.category;
        questionDifficulty.textContent = question.level.toUpperCase();

        questionText.textContent = question.question;
        questionHint.textContent = "Choose the correct answer from the options below.";

        quizProgressFill.style.width = `${(currentIndex / TOTAL_QUESTIONS) * 100}%`;

        answerFeedback.className = "answer-feedback";
        nextQuestionBtn.disabled = true;

        answersGrid.innerHTML = "";

        const letters = ["A", "B", "C", "D"];

        question.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "answer-option";

            const letter = document.createElement("span");
            letter.className = "answer-letter";
            letter.textContent = letters[index];

            const text = document.createElement("span");
            text.className = "answer-text";
            text.textContent = option;

            button.append(letter, text);

            button.addEventListener("click", () => {
                selectAnswer(index, button);
            });

            answersGrid.appendChild(button);
        });

        startTimer();
    }

    // -------------------------------------
    // SELECT ANSWER
    // -------------------------------------

    function selectAnswer(selectedIndex, selectedButton) {
        if (questionLocked) return;

        questionLocked = true;
        stopTimer();

        const question = quizQuestions[currentIndex];
        const isCorrect = selectedIndex === question.answer;
        const buttons = answersGrid.querySelectorAll(".answer-option");

        buttons.forEach(button => {
            button.disabled = true;
        });

        buttons[question.answer].classList.add("correct");

        if (isCorrect) {
            selectedButton.classList.add("correct");

            const settings = levelSettings[selectedLevel];
            const speedBonus = Math.ceil(timeLeft / 5);
            const earnedXP = Math.round(
                (settings.points + speedBonus) * settings.multiplier
            );

            correctAnswers++;
            score += earnedXP;
            xp += earnedXP;

            feedbackIcon.textContent = "✓";
            feedbackTitle.textContent = "Correct Answer!";
            feedbackText.textContent = `${question.explanation} You earned ${earnedXP} XP.`;

            answerFeedback.className = "answer-feedback show";
        } else {
            selectedButton.classList.add("wrong");

            wrongAnswers++;

            feedbackIcon.textContent = "✕";
            feedbackTitle.textContent = "Not Quite!";
            feedbackText.textContent = `Correct answer: ${question.options[question.answer]}. ${question.explanation}`;

            answerFeedback.className = "answer-feedback show incorrect";
        }

        saveAnswer(selectedIndex, isCorrect);
        liveXP.textContent = xp;

        nextQuestionBtn.disabled = false;
        nextQuestionBtn.textContent =
            currentIndex === TOTAL_QUESTIONS - 1
                ? "View Results →"
                : "Next Question →";
    }

    // -------------------------------------
    // TIMEOUT
    // -------------------------------------

    function handleTimeout() {
        if (questionLocked) return;

        questionLocked = true;

        const question = quizQuestions[currentIndex];
        const buttons = answersGrid.querySelectorAll(".answer-option");

        buttons.forEach(button => {
            button.disabled = true;
        });

        buttons[question.answer].classList.add("correct");

        wrongAnswers++;

        feedbackIcon.textContent = "!";
        feedbackTitle.textContent = "Time Is Up!";
        feedbackText.textContent = `The correct answer is ${question.options[question.answer]}. ${question.explanation}`;

        answerFeedback.className = "answer-feedback show incorrect";

        saveAnswer(null, false);

        nextQuestionBtn.disabled = false;
        nextQuestionBtn.textContent =
            currentIndex === TOTAL_QUESTIONS - 1
                ? "View Results →"
                : "Next Question →";
    }

    // -------------------------------------
    // SAVE ANSWER
    // -------------------------------------

    function saveAnswer(selectedIndex, isCorrect) {
        const question = quizQuestions[currentIndex];

        answerHistory.push({
            question: question.question,
            category: question.category,
            level: question.level,
            options: [...question.options],
            correctAnswer: question.answer,
            selectedAnswer: selectedIndex,
            isCorrect,
            explanation: question.explanation
        });
    }

    // -------------------------------------
    // NEXT QUESTION
    // -------------------------------------

    nextQuestionBtn.addEventListener("click", () => {
        if (!questionLocked) return;

        currentIndex++;

        if (currentIndex >= TOTAL_QUESTIONS) {
            finishGame();
        } else {
            renderQuestion();
        }
    });

    // -------------------------------------
    // RESULTS
    // -------------------------------------

    function finishGame() {
        stopTimer();
        quizProgressFill.style.width = "100%";

        const accuracy = Math.round(
            (correctAnswers / TOTAL_QUESTIONS) * 100
        );

        const finalPoints = Math.min(100, Math.round(
            (correctAnswers / TOTAL_QUESTIONS) * 100
        ));

        finalScore.textContent = finalPoints;
        correctCount.textContent = correctAnswers;
        wrongCount.textContent = wrongAnswers;
        accuracyValue.textContent = `${accuracy}%`;
        totalXP.textContent = xp;

        if (accuracy >= 90) {
            resultMedal.textContent = "🏆";
            resultTitle.textContent = "Outstanding!";
            resultMessage.textContent = "You are a true technology champion!";
            resultRank.textContent = "NEXUS LEGEND";
        } else if (accuracy >= 75) {
            resultMedal.textContent = "🥇";
            resultTitle.textContent = "Excellent Work!";
            resultMessage.textContent = "Your technical knowledge is impressive.";
            resultRank.textContent = "NEXUS EXPERT";
        } else if (accuracy >= 50) {
            resultMedal.textContent = "🥈";
            resultTitle.textContent = "Good Job!";
            resultMessage.textContent = "You are making progress. Keep learning!";
            resultRank.textContent = "NEXUS EXPLORER";
        } else {
            resultMedal.textContent = "🚀";
            resultTitle.textContent = "Keep Practicing!";
            resultMessage.textContent = "Every expert started as a beginner. Try again!";
            resultRank.textContent = "NEXUS ROOKIE";
        }

        showScreen("result");
    }

    // -------------------------------------
    // REVIEW ANSWERS
    // -------------------------------------

    function renderReview() {
        reviewList.innerHTML = "";

        answerHistory.forEach((item, index) => {
            const article = document.createElement("article");
            article.className = "review-item";

            const top = document.createElement("div");
            top.className = "review-item-top";

            const number = document.createElement("span");
            number.className = "review-item-number";
            number.textContent = `QUESTION ${String(index + 1).padStart(2, "0")} · ${item.category}`;

            const status = document.createElement("span");
            status.className = `review-status ${item.isCorrect ? "correct" : "wrong"}`;
            status.textContent = item.isCorrect ? "CORRECT" : "INCORRECT";

            top.append(number, status);

            const title = document.createElement("h3");
            title.textContent = item.question;

            const userAnswer = document.createElement("p");
            userAnswer.className = "review-answer";

            const userAnswerLabel = document.createElement("strong");
            userAnswerLabel.textContent = "Your answer: ";

            const userAnswerText = document.createTextNode(
                item.selectedAnswer === null
                    ? "No answer (Time expired)"
                    : item.options[item.selectedAnswer]
            );

            userAnswer.append(userAnswerLabel, userAnswerText);

            const correctAnswer = document.createElement("p");
            correctAnswer.className = "review-answer";

            const correctLabel = document.createElement("strong");
            correctLabel.textContent = "Correct answer: ";

            const correctText = document.createTextNode(
                item.options[item.correctAnswer]
            );

            correctAnswer.append(correctLabel, correctText);

            const explanation = document.createElement("div");
            explanation.className = "review-explanation";
            explanation.textContent = item.explanation;

            article.append(
                top,
                title,
                userAnswer,
                correctAnswer,
                explanation
            );

            reviewList.appendChild(article);
        });
    }

    reviewAnswersBtn.addEventListener("click", () => {
        renderReview();
        showScreen("review");
    });

    reviewHomeBtn.addEventListener("click", () => {
        showScreen("result");
    });

    // -------------------------------------
    // RESTART / RETURN HOME
    // -------------------------------------

    playAgainBtn.addEventListener("click", () => {
        showScreen("level");
    });

    returnHomeBtn.addEventListener("click", () => {
        stopTimer();
        showScreen("intro");
    });

    quitQuestBtn.addEventListener("click", () => {
        const shouldExit = window.confirm(
            "Are you sure you want to exit this quest? Your current progress will be lost."
        );

        if (!shouldExit) return;

        stopTimer();
        showScreen("intro");
    });

    // -------------------------------------
    // CLEANUP
    // -------------------------------------

    window.addEventListener("beforeunload", stopTimer);

});