import React, { useState, useEffect } from 'react';
import './customQuiz.css';

// random whole number from min to max (including both)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// make one question using this quiz's settings
function createQuestion(minLimit, maxLimit, operators) {
  const operatorIndex = getRandomNumber(0, operators.length - 1);
  const operator = operators[operatorIndex];

  let num1;
  let num2;
  let answer;
  let symbol;

  if (operator === '+') {
    num1 = getRandomNumber(minLimit, maxLimit);
    num2 = getRandomNumber(minLimit, maxLimit);
    answer = num1 + num2;
    symbol = '+';
  } else if (operator === '-') {
    num1 = getRandomNumber(minLimit, maxLimit);
    num2 = getRandomNumber(minLimit, maxLimit);
    answer = num1 - num2;
    symbol = '-';
  } else if (operator === '*') {
    num1 = getRandomNumber(minLimit, maxLimit);
    num2 = getRandomNumber(minLimit, maxLimit);
    answer = num1 * num2;
    symbol = '×';
  } else {
    // division: make a whole-number answer
    // pick answer and num2 first, then num1 = answer * num2
    let safeMin = minLimit;
    if (safeMin < 1) {
      safeMin = 1;
    }

    answer = getRandomNumber(safeMin, maxLimit);
    num2 = getRandomNumber(safeMin, maxLimit);
    num1 = answer * num2;

    // if num1 is bigger than maxLimit, use smaller numbers
    if (num1 > maxLimit) {
      answer = getRandomNumber(safeMin, safeMin + 2);
      num2 = getRandomNumber(safeMin, safeMin + 2);
      num1 = answer * num2;

      // still too big? use the smallest safe values
      if (num1 > maxLimit) {
        answer = safeMin;
        num2 = safeMin;
        num1 = answer * num2;
      }
    }

    symbol = '÷';
  }

  return {
    text: num1 + ' ' + symbol + ' ' + num2,
    answer: answer,
  };
}

// make all questions for one quiz
function createAllQuestions(minLimit, maxLimit, totalQuestions, operators) {
  const list = [];

  for (let i = 0; i < totalQuestions; i++) {
    list.push(createQuestion(minLimit, maxLimit, operators));
  }

  return list;
}

// count how many results have a status like "correct"
function countStatus(results, status) {
  let count = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i].status === status) {
      count = count + 1;
    }
  }

  return count;
}

// ---------- ONE QUIZ (uses settings from the form) ----------
function SingleQuiz(props) {
  const settings = props.settings;
  const quizNumber = props.quizNumber;

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(settings.timer);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);

  // timer for this quiz only
  useEffect(function () {
    if (!started || finished || timedOut) {
      return;
    }

    if (timeLeft <= 0) {
      setTimedOut(true);
      return;
    }

    const timerId = setTimeout(function () {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return function () {
      clearTimeout(timerId);
    };
  }, [started, finished, timedOut, timeLeft]);

  function startQuiz() {
    const newQuestions = createAllQuestions(
      settings.minLimit,
      settings.maxLimit,
      settings.totalQuestions,
      settings.operators
    );

    setQuestions(newQuestions);
    setCurrentIndex(0);
    setUserAnswer('');
    setTimeLeft(settings.timer);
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
      status = 'timeout';
    } else if (userAnswer !== '' && Number(userAnswer) === currentQuestion.answer) {
      status = 'correct';
      newScore = score + 1;
    } else {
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

    if (currentIndex + 1 >= settings.totalQuestions) {
      setFinished(true);
      return;
    }

    setCurrentIndex(currentIndex + 1);
    setUserAnswer('');
    setTimeLeft(settings.timer);
    setTimedOut(false);
  }

  // show settings before the user starts this quiz
  if (!started) {
    return (
      <div className="single-quiz">
        <h2>Quiz {quizNumber}</h2>
        <p className="quiz-settings-text">
          Numbers: {settings.minLimit} to {settings.maxLimit}
          <br />
          Questions: {settings.totalQuestions}
          <br />
          Timer: {settings.timer} seconds
          <br />
          Operators: {settings.operators.join(', ')}
        </p>
        <button className="quiz-btn" onClick={startQuiz}>
          Start This Quiz
        </button>
      </div>
    );
  }

  // final results for this quiz
  if (finished) {
    return (
      <div className="single-quiz">
        <h2>Quiz {quizNumber} Complete</h2>
        <p className="final-score-text">
          Score: {score} / {settings.totalQuestions}
        </p>
        <p>
          Correct: {countStatus(results, 'correct')} · Incorrect:{' '}
          {countStatus(results, 'incorrect')} · Timed out:{' '}
          {countStatus(results, 'timeout')}
        </p>

        <ul className="review-list">
          {results.map(function (item, index) {
            return (
              <li key={index} className={'review-item review-' + item.status}>
                Q{index + 1}: {item.question} = ? — Your answer: {item.userAnswer} —
                Correct: {item.correctAnswer}
              </li>
            );
          })}
        </ul>

        <button className="quiz-btn" onClick={startQuiz}>
          Play Again
        </button>
      </div>
    );
  }

  // question screen
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex + 1 === settings.totalQuestions;

  let timerClass = 'timer';
  if (timedOut) {
    timerClass = 'timer timer-done';
  } else if (timeLeft <= 5) {
    timerClass = 'timer timer-urgent';
  }

  return (
    <div className="single-quiz">
      <h2>Quiz {quizNumber}</h2>

      <div className="quiz-top">
        <span>
          Question {currentIndex + 1} of {settings.totalQuestions}
        </span>
        <span className={timerClass}>
          {timedOut ? 'Time is up!' : timeLeft + 's'}
        </span>
      </div>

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
      />

      {timedOut && (
        <p className="timeout-msg">Time ran out — 0 points. Click Next.</p>
      )}

      <button className="quiz-btn" onClick={goToNext}>
        {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
      </button>

      <p className="score-so-far">Score so far: {score}</p>
    </div>
  );
}

// ---------- MAIN PAGE (form + list of quizzes) ----------
function CustomQuiz() {
  const [minLimit, setMinLimit] = useState('');
  const [maxLimit, setMaxLimit] = useState('');
  const [totalQuestions, setTotalQuestions] = useState('');
  const [timer, setTimer] = useState('');
  const [usePlus, setUsePlus] = useState(false);
  const [useMinus, setUseMinus] = useState(false);
  const [useMultiply, setUseMultiply] = useState(false);
  const [useDivide, setUseDivide] = useState(false);
  const [errors, setErrors] = useState({});
  const [quizzes, setQuizzes] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    // blank checks
    if (minLimit === '') {
      newErrors.minLimit = 'Min Limit is required';
    }

    if (maxLimit === '') {
      newErrors.maxLimit = 'Max Limit is required';
    }

    if (totalQuestions === '') {
      newErrors.totalQuestions = 'Number of Questions is required';
    }

    if (timer === '') {
      newErrors.timer = 'Timer is required';
    }

    // turn text into numbers
    const minNumber = Number(minLimit);
    const maxNumber = Number(maxLimit);
    const questionsNumber = Number(totalQuestions);
    const timerNumber = Number(timer);

    // invalid number checks (only if the field is not blank)
    if (minLimit !== '' && (Number.isNaN(minNumber) || minNumber < 0)) {
      newErrors.minLimit = 'Min Limit must be a number 0 or more';
    }

    if (maxLimit !== '' && (Number.isNaN(maxNumber) || maxNumber < 0)) {
      newErrors.maxLimit = 'Max Limit must be a number 0 or more';
    }

    // max must be bigger than min
    if (
      minLimit !== '' &&
      maxLimit !== '' &&
      !Number.isNaN(minNumber) &&
      !Number.isNaN(maxNumber) &&
      maxNumber <= minNumber
    ) {
      newErrors.maxLimit = 'Max Limit must be greater than Min Limit';
    }

    if (
      totalQuestions !== '' &&
      (Number.isNaN(questionsNumber) || questionsNumber < 1)
    ) {
      newErrors.totalQuestions = 'Number of Questions must be at least 1';
    }

    if (timer !== '' && (Number.isNaN(timerNumber) || timerNumber < 1)) {
      newErrors.timer = 'Timer must be at least 1 second';
    }

    // at least one operator must be selected
    if (!usePlus && !useMinus && !useMultiply && !useDivide) {
      newErrors.operators = 'Please select at least one operator';
    }

    setErrors(newErrors);

    // if there are any errors, stop here
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // build the list of selected operators
    const selectedOperators = [];

    if (usePlus) {
      selectedOperators.push('+');
    }
    if (useMinus) {
      selectedOperators.push('-');
    }
    if (useMultiply) {
      selectedOperators.push('*');
    }
    if (useDivide) {
      selectedOperators.push('/');
    }

    // create one new quiz with these settings
    const newQuiz = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      minLimit: minNumber,
      maxLimit: maxNumber,
      totalQuestions: questionsNumber,
      timer: timerNumber,
      operators: selectedOperators,
    };

    // add this quiz to the list (old quizzes stay on the page)
    setQuizzes(function (oldQuizzes) {
      return [...oldQuizzes, newQuiz];
    });

    // clear the form for the next quiz
    setMinLimit('');
    setMaxLimit('');
    setTotalQuestions('');
    setTimer('');
    setUsePlus(false);
    setUseMinus(false);
    setUseMultiply(false);
    setUseDivide(false);
    setErrors({});
  }

  return (
    <div className="custom-quiz-page">
      <h1>Custom Math Quiz</h1>
      <p className="page-intro">
        Fill the form and submit to create a quiz. Submit again to add another
        quiz on the same page. Each quiz uses its own settings.
      </p>

      <form className="quiz-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Min Limit of the operand</label>
          <input
            type="number"
            value={minLimit}
            onChange={function (e) {
              setMinLimit(e.target.value);
            }}
          />
          {errors.minLimit && <p className="error">{errors.minLimit}</p>}
        </div>

        <div className="form-group">
          <label>Max Limit of the operand</label>
          <input
            type="number"
            value={maxLimit}
            onChange={function (e) {
              setMaxLimit(e.target.value);
            }}
          />
          {errors.maxLimit && <p className="error">{errors.maxLimit}</p>}
        </div>

        <div className="form-group">
          <label>Number of Questions</label>
          <input
            type="number"
            value={totalQuestions}
            onChange={function (e) {
              setTotalQuestions(e.target.value);
            }}
          />
          {errors.totalQuestions && (
            <p className="error">{errors.totalQuestions}</p>
          )}
        </div>

        <div className="form-group">
          <label>Timer for each question (seconds)</label>
          <input
            type="number"
            value={timer}
            onChange={function (e) {
              setTimer(e.target.value);
            }}
          />
          {errors.timer && <p className="error">{errors.timer}</p>}
        </div>

        <div className="form-group">
          <label>Operators</label>
          <div className="operator-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={usePlus}
                onChange={function (e) {
                  setUsePlus(e.target.checked);
                }}
              />
              +
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={useMinus}
                onChange={function (e) {
                  setUseMinus(e.target.checked);
                }}
              />
              -
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={useMultiply}
                onChange={function (e) {
                  setUseMultiply(e.target.checked);
                }}
              />
              *
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={useDivide}
                onChange={function (e) {
                  setUseDivide(e.target.checked);
                }}
              />
              /
            </label>
          </div>
          {errors.operators && <p className="error">{errors.operators}</p>}
        </div>

        <button className="quiz-btn" type="submit">
          Create Quiz
        </button>
      </form>

      <p className="quiz-count">Quizzes on this page: {quizzes.length}</p>

      <div className="quizzes-list">
        {quizzes.map(function (quiz, index) {
          return (
            <SingleQuiz
              key={quiz.id}
              quizNumber={index + 1}
              settings={quiz}
            />
          );
        })}
      </div>
    </div>
  );
}

export default CustomQuiz;


