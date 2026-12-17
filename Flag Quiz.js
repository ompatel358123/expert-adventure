// Flag Quiz

const countries = [
    // Europe
    {name: "France", code: "fr", region: "Europe"},
    {name: "Germany", code: "de", region: "Europe"},
    {name: "Italy", code: "it", region: "Europe"},
    { name: "Spain", code: "es", region: "Europe" },
  { name: "United Kingdom", code: "gb", region: "Europe" },
  { name: "Sweden", code: "se", region: "Europe" },
  { name: "Norway", code: "no", region: "Europe" },
  { name: "Greece", code: "gr", region: "Europe" },
  { name: "Poland", code: "pl", region: "Europe" },
  { name: "Switzerland", code: "ch", region: "Europe" },
  { name: "Netherlands", code: "nl", region: "Europe" },
  { name: "Ireland", code: "ie", region: "Europe" },

   //Asia
   {name: "Japan", code: "jp", region: "Asia"},
   {name: "South Korea", code: "kr", region: "Asia"},
   {name: "India", code: "in", region: "Asia"},
   {name: "China", code: "cn", region: "Asia"},
   {name: "Thailand", code: "th", region: "Asia"},
   {name: "Vietnam", code: "vn", region: "Asia"},
   {name: "Indonesia", code: "id", region: "Asia"},
   {name: "Indonesia", code: "id", region: "Asia"},
   {name: "Philippines", code: "ph", region: "Asia"},
    {name: "Saudi Arabia", code: "sa", region: "Asia"},
    {name: "Turkey", code: "tr", region: "Asia"},
    {name: "Singapore", code: "sg", region: "Asia"},
    {name: "Nepal", code: "np", region: "Asia"},

    // Americas
    {name: "United States", code: "us", region: "Americas"},
    {name: "Canada", code: "ca", region: "Americas"},
    {name: "Brazil", code: "br", region: "Americas"},
    {name: "Mexico", code: "mx", region: "Americas"},
    {name: "Argentina", code: "ar", region: "Americas"},
    {name: "Colombia", code: "co", region: "Americas"},
    {name: "Chile", code: "cl", region: "Americas"},
    {name: "Peru", code: "pe", region: "Americas"},
    {name: "Jamaica", code: "jm", region: "Americas"},
    {name: "Cuba", code: "cu", region: "Americas"},

    // Africa
    {name: "Nigeria", code: "ng", region: "Africa"},
    {name: "Egypt", code: "eg", region: "Africa"},
    {name: "South Africa", code: "za", region: "Africa"},
    {name: "Kenya", code: "ke", region: "Africa"},
    {name: "Morocco", code: "ma", region: "Africa"},
    {name: "Ghana", code: "gh", region: "Africa"},
    {name: "Ethiopia", code: "et", region: "Africa"},
    {name: "Tanzania", code: "tz", region: "Africa"},
    {name: "Senegal", code: "sn", region: "Africa"},
    {name: "Algeria", code: "dz", region: "Africa"},
]

// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");
const regionSelect = document.getElementById("region");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCountEl = document.getElementById("question-count");
const streakDisplayEl = document.getElementById("streak-display");
const scoreDisplayEl = document.getElementById("score-display");
const flagImgEl = document.getElementById("flag-img");
const optionsContainer = document.getElementById("options-container");
const feedbackEl = document.getElementById("feedback");
const finalScoreEl = document.getElementById("final-score");
const bestStreakMsgEl = document.getElementById("best-streak-msg");

//Game State
const TOTAL_QUESTIONS = 10;
 let pool = [];
 let questionQueue = [];
 let currentQuestionIndex = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;
let answered = false;

function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function startGame() {
    const selectedRegion = regionSelect.value;
    pool = selectedRegion === "all"
    ? countries
    : countries.filter(c => c.region === selectedRegion);

    questionQueue = shuffle(pool).slice(0, TOTAL_QUESTIONS);
    currentQuestionIndex = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;

    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    loadQuestion();
}

function loadQuestion() {
    answered = false;
    feedbackEl.textContent = "";
    nextBtn.classList.add("hidden");
    optionsContainer.innerHTML = "";

    const currentCountry = questionQueue[currentQuestionIndex];
    questionCountEl.textContent = `Question ${currentQuestionIndex + 1} / ${TOTAL_QUESTIONS}`;
    streakDisplayEl.textContent = `🔥 Streak: ${streak}`;
    scoreDisplayEl.textContent = `Score: ${score}`;

    flagImg.src = `https://flagcdn.com/w320/${currentCountry.code}.png`;
    flagImg.alt = `Flag of ${currentCountry.name}`;

    // Pick 3 random wrong answers from the same pool
    const wrongChoices = shuffle(pool.filter(c => c.code !== currentCountry.code)).slice(0, 3);
    const choices = shuffle([currentCountry, ...wrongChoices]);

    choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = choice.name;
        btn.addEventListener("click", () => handleAnswer(btn, choice, currentCountry));
        optionsContainer.appendChild(btn);
    })
}

function handleAnswer(selectedBtn, selectedCountry, correctCountry) {
    if (answered) return;
    answered = true;

    const buttons = optionsContainer.querySelectorAll(".option-btn");
    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correctCountry.name) {
            btn.classList.add("correct");
        }
    });
    if (selectedCountry.code === correctCountry.code) {
        score++;
        streak++;
        if (streak > bestStreak) bestStreak = streak;
        feedbackEl.textContent = "Correct!";
        feedbackEl.style.color = "#4ade80";
    } else {
        streak = 0;
        selectedBtn.classList.add("wrong!");
        feedbackEl.textContent = `Wrong! That's ${correctCountry.name}.`;
    }
    streakDisplayEl.textContent = `🔥 Streak: ${streak}`;
    scoreDisplayEl.textContent = `Score: ${score}`;
    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < TOTAL_QUESTIOND) {
        loadQuestions();
    } else {
        showEndScreen();
    }
}

function showEndScreen() {
    quizScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");
    finalScoreEl.textContent = score;
    bestStreakMsgEl.textContent = `Best Streak: ${bestStreak} in a row`;
}

// Keyboard support (1-4 to pick options, Enter/Space for Next)
document.addEventListener("keydown", (e) => {
    if (quizScreen.classList.contains("hidden")) return;

    if (!answered && ["1", "2", "3", "4"].includes(e.key)) {
        const buttons = optionsContainer.querySelectorAll(".option-btn");
        const index = Number(e.key) - 1;
        if (buttons[index]) buttons[index].click();
    } else if (answered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        nextBtn.click();
    }
});

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", () => {
    endScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
})