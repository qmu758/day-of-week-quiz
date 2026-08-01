"use strict";

const WEEKDAYS = ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"];
const ONE_DAY = 24 * 60 * 60 * 1000;

const dateElement = document.querySelector("#question-date");
const choicesElement = document.querySelector("#choices");
const resultElement = document.querySelector("#result");
const nextButton = document.querySelector("#next-button");
const correctCountElement = document.querySelector("#correct-count");
const answerCountElement = document.querySelector("#answer-count");
const streakCountElement = document.querySelector("#streak-count");
const dateRangeElement = document.querySelector("#date-range");

let correctAnswer = "";
let correctCount = 0;
let answerCount = 0;
let streakCount = 0;
let answered = false;

function shuffle(items) {
  const array = [...items];
  for (let index = array.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [array[index], array[randomIndex]] = [array[randomIndex], array[index]];
  }
  return array;
}

function createRandomDate() {
  const currentYear = new Date().getFullYear();
  const startUtc = Date.UTC(currentYear, 0, 1);
  const endUtc = Date.UTC(currentYear, 11, 31);
  const totalDays = Math.floor((endUtc - startUtc) / ONE_DAY) + 1;
  const offset = Math.floor(Math.random() * totalDays);
  return new Date(startUtc + offset * ONE_DAY);
}

function formatDate(date) {
  return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
}

function createChoices(answer) {
  const alternatives = shuffle(WEEKDAYS.filter((day) => day !== answer)).slice(0, 3);
  return shuffle([answer, ...alternatives]);
}

function updateScore() {
  correctCountElement.textContent = correctCount;
  answerCountElement.textContent = answerCount;
  streakCountElement.textContent = streakCount;
}

function showQuestion() {
  const date = createRandomDate();
  const currentYear = new Date().getFullYear();
  correctAnswer = WEEKDAYS[date.getUTCDay()];
  answered = false;

  dateRangeElement.textContent = `出題範囲：${currentYear}年1月1日〜${currentYear}年12月31日`;
  dateElement.textContent = formatDate(date);
  dateElement.dateTime = date.toISOString().slice(0, 10);
  resultElement.textContent = "";
  resultElement.className = "result";
  nextButton.hidden = true;
  choicesElement.replaceChildren();

  createChoices(correctAnswer).forEach((weekday) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = weekday;
    button.dataset.weekday = weekday;
    button.addEventListener("click", () => checkAnswer(button));
    choicesElement.append(button);
  });
}

function checkAnswer(selectedButton) {
  if (answered) return;
  answered = true;
  answerCount += 1;

  const isCorrect = selectedButton.dataset.weekday === correctAnswer;
  if (isCorrect) {
    correctCount += 1;
    streakCount += 1;
    resultElement.textContent = "正解！ お見事です。";
    resultElement.classList.add("is-correct");
  } else {
    streakCount = 0;
    selectedButton.classList.add("incorrect");
    resultElement.textContent = `残念。正解は${correctAnswer}です。`;
    resultElement.classList.add("is-incorrect");
  }

  choicesElement.querySelectorAll(".choice").forEach((button) => {
    button.disabled = true;
    if (button.dataset.weekday === correctAnswer) button.classList.add("correct");
  });

  updateScore();
  nextButton.hidden = false;
  nextButton.focus();
}

nextButton.addEventListener("click", showQuestion);
showQuestion();
