import React, { useState, useEffect } from 'react';
import './mathQuiz.css';

const TOTAL_QUESTIONS = 20;
const TIME_LIMIT = 20;
const OPERATORS = ['+', '-', '*', '/'];

// random whole number from min to max (including both)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// make one math question with numbers less than 20
function createQuestion() {
  const operator = OPERATORS[getRandomNumber(0, 3)];
  let num1;
  let num2;
  let answer;
  let symbol;

  if (operator === '+') {
    num1 = getRandomNumber(0, 19);
    num2 = getRandomNumber(0, 19);
    answer = num1 + num2;
    symbol = '+';
  } else if (operator === '-') {
    num1 = getRandomNumber(0, 19);
    num2 = getRandomNumber(0, 19);
    answer = num1 - num2;
    symbol = '-';
  } else if (operator === '*') {
    num1 = getRandomNumber(0, 19);
    num2 = getRandomNumber(0, 19);
    answer = num1 * num2;
    symbol = '×';
  } else {
    // division: pick small numbers so the answer is a whole number
    // example: 12 ÷ 3 = 4  →  num1 = 12, num2 = 3, answer = 4
    answer = getRandomNumber(1, 9);
    num2 = getRandomNumber(1, 9);
    num1 = answer * num2;

    // if num1 is 20 or more, try again with smaller values
    if (num1 >= 20) {
      answer = getRandomNumber(1, 4);
      num2 = getRandomNumber(1, 4);
      num1 = answer * num2;
    }

    symbol = '÷';
  }

  return {
    text: num1 + ' ' + symbol + ' ' + num2,
    answer: answer,
  };
}

// make all 20 questions at the start
function createAllQuestions() {
  const list = [];

  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    list.push(createQuestion());
  }

  return list;
}

// count how many results have a certain status ("correct", "incorrect", "timeout")
function countStatus(results, status) {
  let count = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i].status === status) {
      count = count + 1;
    }
  }

  return count;
}

function MathQuiz() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);

  // timer: every 1 second, subtract 1 from timeLeft
  useEffect(function () {
    // do not run the timer on start/finish screens, or after timeout
    if (!started || finished || timedOut) {
      return;
    }

    // when time hits 0, lock the input
    if (timeLeft <= 0) {
      setTimedOut(true);
      return;
    }

    const timerId = setTimeout(function () {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    // cleanup: clear the timeout if the component updates again
    return function () {
      clearTimeout(timerId);
    };
  }, [started, finished, timedOut, timeLeft]);

  function startQuiz() {
    setQuestions(createAllQuestions());
    setCurrentIndex(0);
    setUserAnswer('');
    setTimeLeft(TIME_LIMIT);
    setTimedOut(false);
    setScore(0);
    setResults([]);
    setFinished(false);
    setStarted(true);
  }

  function goToNext() {
    const currentQuestion = questions[currentIndex];
    let status;
    let newScore = score;

    if (timedOut) {
      // time ran out → 0 points
      status = 'timeout';
    } else if (Number(userAnswer) === currentQuestion.answer && userAnswer !== '') {
      // correct → 1 point
      status = 'correct';
      newScore = score + 1;
    } else {
      // wrong or blank → 0 points
      status = 'incorrect';
    }

    const newResult = {
      question: currentQuestion.text,
      correctAnswer: currentQuestion.answer,
      userAnswer: timedOut ? 'Timed out' : userAnswer === '' ? '(blank)' : userAnswer,
      status: status,
    };

    const updatedResults = [...results, newResult];

    setResults(updatedResults);
    setScore(newScore);

    // last question? show final screen
    if (currentIndex + 1 >= TOTAL_QUESTIONS) {
      setFinished(true);
      return;
    }

    // otherwise go to the next question and reset the timer
    setCurrentIndex(currentIndex + 1);
    setUserAnswer('');
    setTimeLeft(TIME_LIMIT);
    setTimedOut(false);
  }

  // ---------- START SCREEN ----------
  if (!started) {
    return (
      <div className="math-quiz">
        <h1>Math Quiz</h1>
        <p className="quiz-intro">
          20 questions. Each one has a 20 second timer.
          You cannot go back to change an answer.
        </p>
        <ul className="quiz-rules">
          <li>Correct = 1 point</li>
          <li>Wrong = 0 points</li>
          <li>Timed out = 0 points</li>
        </ul>
        <button className="quiz-btn quiz-btn-primary" onClick={startQuiz}>
          Start Quiz
        </button>
      </div>
    );
  }

  // ---------- FINAL RESULTS SCREEN ----------
  if (finished) {
    const correctCount = countStatus(results, 'correct');
    const incorrectCount = countStatus(results, 'incorrect');
    const timeoutCount = countStatus(results, 'timeout');

    return (
      <div className="math-quiz">
        <h1>Quiz Complete</h1>

        <div className="final-summary">
          <div className="summary-card summary-score">
            <span className="summary-label">Final Score</span>
            <span className="summary-value">
              {score} / {TOTAL_QUESTIONS}
            </span>
          </div>
          <div className="summary-card summary-correct">
            <span className="summary-label">Correct</span>
            <span className="summary-value">{correctCount}</span>
          </div>
          <div className="summary-card summary-incorrect">
            <span className="summary-label">Incorrect</span>
            <span className="summary-value">{incorrectCount}</span>
          </div>
          <div className="summary-card summary-timeout">
            <span className="summary-label">Timed Out</span>
            <span className="summary-value">{timeoutCount}</span>
          </div>
        </div>

        <h2 className="review-title">Answer Review</h2>
        <ul className="review-list">
          {results.map(function (item, index) {
            return (
              <li key={index} className={'review-item review-' + item.status}>
                <span className="review-q">
                  Q{index + 1}: {item.question} = ?
                </span>
                <span className="review-a">Your answer: {item.userAnswer}</span>
                <span className="review-correct">Correct: {item.correctAnswer}</span>
              </li>
            );
          })}
        </ul>

        <button className="quiz-btn quiz-btn-primary" onClick={startQuiz}>
          Play Again
        </button>
      </div>
    );
  }

  // ---------- QUESTION SCREEN ----------
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex + 1 === TOTAL_QUESTIONS;

  let timerClass = 'timer';
  if (timedOut) {
    timerClass = 'timer timer-done';
  } else if (timeLeft <= 5) {
    timerClass = 'timer timer-urgent';
  }

  return (
    <div className="math-quiz">
      <div className="quiz-top">
        <span className="question-count">
          Question {currentIndex + 1} of {TOTAL_QUESTIONS}
        </span>
        <span className={timerClass}>
          {timedOut ? 'Time is up!' : timeLeft + 's'}
        </span>
      </div>

      <div className="question-box">
        <p className="question-text">{currentQuestion.text} = ?</p>

        <input
          className="answer-input"
          type="number"
          value={userAnswer}
          onChange={function (e) {
            setUserAnswer(e.target.value);
          }}
          disabled={timedOut}
          placeholder={timedOut ? 'Time ran out' : 'Type your answer'}
          autoFocus
        />

        {timedOut && (
          <p className="timeout-msg">
            Time ran out — 0 points. Click Next to continue.
          </p>
        )}

        <button className="quiz-btn quiz-btn-primary" onClick={goToNext}>
          {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>

      <div className="score-bar">
        <span>Score so far: {score}</span>
        <span>
          Correct: {countStatus(results, 'correct')} · Incorrect:{' '}
          {countStatus(results, 'incorrect')} · Timed out:{' '}
          {countStatus(results, 'timeout')}
        </span>
      </div>
    </div>
  );
}

export default MathQuiz;
