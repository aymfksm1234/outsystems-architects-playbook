/**
 * DevQuest Interactive - Logic & State Management
 */

// App State
const state = {
    currentQuestionIndex: 0,
    score: 0,
    questions: [...questionsData] // questionsData is injected from questions.js
};

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const dom = {
    startBtn: document.getElementById('start-btn'),
    progressBar: document.getElementById('progress-bar'),
    questionCount: document.getElementById('question-count'),
    scoreDisplay: document.getElementById('score-display'),
    topicBadge: document.getElementById('topic-badge'),
    questionText: document.getElementById('question-text'),
    codeContainer: document.getElementById('code-snippet-container'),
    codeSnippet: document.getElementById('code-snippet'),
    choicesContainer: document.getElementById('choices-container'),
    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    feedbackSource: document.getElementById('feedback-source'),
    nextBtn: document.getElementById('next-btn'),
    finalScore: document.getElementById('final-score'),
    resultMessage: document.getElementById('result-message'),
    retryBtn: document.getElementById('retry-btn'),
    resultEmoji: document.getElementById('result-emoji')
};

// Functions
function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function initGame() {
    state.currentQuestionIndex = 0;
    state.score = 0;
    updateScore();
    loadQuestion();
    showScreen('quiz');
}

function updateScore() {
    dom.scoreDisplay.textContent = `Score: ${state.score}`;
}

function loadQuestion() {
    const q = state.questions[state.currentQuestionIndex];
    
    // Update progress
    const progress = (state.currentQuestionIndex / state.questions.length) * 100;
    dom.progressBar.style.width = `${progress}%`;
    dom.questionCount.textContent = `Question ${state.currentQuestionIndex + 1}/${state.questions.length}`;
    
    // Set text
    dom.topicBadge.textContent = q.topic;
    dom.questionText.textContent = q.question;
    
    // Handle code snippet
    if (q.codeSnippet) {
        dom.codeSnippet.textContent = q.codeSnippet;
        dom.codeContainer.classList.remove('hidden');
    } else {
        dom.codeContainer.classList.add('hidden');
    }
    
    // Render Choices
    dom.choicesContainer.innerHTML = '';
    q.choices.forEach((choiceText, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerHTML = `<span style="margin-right:1rem; opacity:0.5;">${String.fromCharCode(65 + index)}.</span> ${choiceText}`;
        btn.addEventListener('click', () => handleAnswer(index, btn));
        dom.choicesContainer.appendChild(btn);
    });
    
    // Hide feedback panel
    dom.feedbackPanel.classList.add('hidden');
    dom.feedbackPanel.className = 'feedback-panel hidden'; // reset classes
}

function handleAnswer(selectedIndex, clickedBtn) {
    const q = state.questions[state.currentQuestionIndex];
    const isCorrect = selectedIndex === q.correctAnswer;
    
    // Disable all choices
    const allButtons = dom.choicesContainer.querySelectorAll('.choice-btn');
    allButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correctAnswer) {
            btn.classList.add('correct');
        } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.add('wrong');
        }
    });
    
    // Update State
    if (isCorrect) {
        state.score += 1;
        updateScore();
        dom.feedbackTitle.textContent = "✅ Correct!";
        dom.feedbackPanel.classList.add('correct-panel');
    } else {
        dom.feedbackTitle.textContent = "❌ Incorrect";
        dom.feedbackPanel.classList.add('wrong-panel');
    }
    
    // Show Feedback
    dom.feedbackExplanation.textContent = q.explanation;
    dom.feedbackSource.href = q.sourceUrl;
    dom.feedbackPanel.classList.remove('hidden');
    
    // Update Next Button text if last question
    if (state.currentQuestionIndex === state.questions.length - 1) {
        dom.nextBtn.textContent = "結果を見る ➔";
    } else {
        dom.nextBtn.textContent = "次の問題へ ➔";
    }
    
    // Scroll to feedback (mobile friendly)
    setTimeout(() => {
        dom.feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

function handleNext() {
    state.currentQuestionIndex++;
    if (state.currentQuestionIndex < state.questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const total = state.questions.length;
    dom.finalScore.textContent = `${state.score} / ${total}`;
    
    const percentage = state.score / total;
    if (percentage === 1) {
        dom.resultEmoji.textContent = "👑";
        dom.resultMessage.textContent = "パーフェクト！あなたはOutSystemsマスターです！";
    } else if (percentage >= 0.8) {
        dom.resultEmoji.textContent = "🥇";
        dom.resultMessage.textContent = "素晴らしい！シニアアーキテクトレベルです。";
    } else if (percentage >= 0.5) {
        dom.resultEmoji.textContent = "🥈";
        dom.resultMessage.textContent = "良いスコアです！さらにベストプラクティスを学びましょう。";
    } else {
        dom.resultEmoji.textContent = "📖";
        dom.resultMessage.textContent = "まずはSuccess Portalで基礎を固めましょう！";
    }
    
    // Fill progress bar 100%
    dom.progressBar.style.width = `100%`;
    
    showScreen('result');
}

// Event Listeners
dom.startBtn.addEventListener('click', initGame);
dom.nextBtn.addEventListener('click', handleNext);
dom.retryBtn.addEventListener('click', initGame);

// Load initialization
document.addEventListener('DOMContentLoaded', () => {
    showScreen('start');
});
