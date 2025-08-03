const question = document.getElementById('question');
const choices = Array.from(document.getElementsByClassName('choice-text'));
const progressText = document.getElementById('progressText');
const scoreText = document.getElementById('score');
const progressBarFull = document.getElementById('progressBarFull');
const timerText = document.getElementById('timer');
let userAnswers = []; // Track user selections for review

const CORRECT_BONUS = 10;
const MAX_QUESTIONS = 5;
const questionTime = 5; // seconds per question

let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];
let timerInterval;
let timeLeft;

let questions = [];

fetch(
  'https://opentdb.com/api.php?amount=20&category=22&difficulty=easy&type=multiple'
)
  .then(res => res.json())
  .then(loadedQuestions => {
    questions = loadedQuestions.results.map(loadedQuestion => {
      const formattedQuestion = {
        question: decodeHTML(loadedQuestion.question),
      };

      const answerChoices = loadedQuestion.incorrect_answers.map(ans => decodeHTML(ans));
      formattedQuestion.answer = Math.floor(Math.random() * 4) + 1;
      answerChoices.splice(formattedQuestion.answer - 1, 0, decodeHTML(loadedQuestion.correct_answer));

      answerChoices.forEach((choice, index) => {
        formattedQuestion['choice' + (index + 1)] = choice;
      });

      return formattedQuestion;
    });
document.addEventListener('DOMContentLoaded', () => {
  startGame();
});

    startGame();
  })
  .catch(err => console.error(err));
  game.classList.remove('hidden');
loader.classList.add('hidden');


function decodeHTML(html) {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
}

function startGame() {
  questionCounter = 0;
  score = 0;
  availableQuestions = [...questions];
  scoreText.innerText = score;
  getNewQuestion();
}

function getNewQuestion() {
  if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
   localStorage.setItem("reviewAnswers", JSON.stringify(userAnswers));
return window.location.assign("end.html");

  }

  questionCounter++;
  progressText.innerText = `Question ${questionCounter}/${MAX_QUESTIONS}`;
  progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

  const questionIndex = Math.floor(Math.random() * availableQuestions.length);
  currentQuestion = availableQuestions[questionIndex];
  question.innerText = currentQuestion.question;

  choices.forEach(choice => {
    const number = choice.dataset['number'];
    choice.innerText = currentQuestion['choice' + number];
    choice.parentElement.classList.remove('correct', 'incorrect');
  });

  availableQuestions.splice(questionIndex, 1);
  acceptingAnswers = true;

  // Reset and start timer
  clearInterval(timerInterval);
  timeLeft = questionTime;
  timerText.innerText = `Time left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerText.innerText = `Time left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      acceptingAnswers = false;
      // Move to next question automatically
      choices.forEach(choice => {
        const number = choice.dataset['number'];
        if (number == currentQuestion.answer) {
          choice.parentElement.classList.add('correct');
        }
      });
      setTimeout(() => {
        getNewQuestion();
      }, 1500);
    }
  }, 1000);
}

choices.forEach((choice) => {
 choice.addEventListener("click", (e) => {
  if (!acceptingAnswers) return;

  acceptingAnswers = false;

  const selectedChoice = e.target;
  const selectedAnswer = selectedChoice.dataset["number"];
  const isCorrect = selectedAnswer == currentQuestion.answer;
  const classToApply = isCorrect ? "correct" : "incorrect";

  selectedChoice.parentElement.classList.add("selected", classToApply);

  if (!isCorrect) {
    const correctChoice = choices.find(
      (c) => c.dataset["number"] == currentQuestion.answer
    );
    correctChoice.parentElement.classList.add("selected", "correct");
  }

  if (isCorrect) {
    incrementScore(SCORE_POINTS);
  }

  // Save for review
  userAnswers.push({
    question: currentQuestion.question,
    choices: [
      currentQuestion.choice1,
      currentQuestion.choice2,
      currentQuestion.choice3,
      currentQuestion.choice4,
    ],
    correct: currentQuestion.answer,
    selected: Number(selectedAnswer),
  });

  setTimeout(() => {
    getNewQuestion();
  }, 1200);
});

});


    

    setTimeout(() => {
      selectedChoice.parentElement.classList.remove(classToApply);
      choices.forEach(choice => choice.parentElement.classList.remove('correct', 'incorrect'));
      getNewQuestion();
    }, 1500);
  ;
;

function incrementScore(num) {
  score += num;
  scoreText.innerText = score;
}
game.classList.remove('hidden');
loader.classList.add('hidden');
