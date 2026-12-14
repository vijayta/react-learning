import React, { useState } from 'react';
import './monsterGame.css';

function MonsterGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [logs, setLogs] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState('');

  // random number between min and max (including both)
  function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function startGame() {
    setGameStarted(true);
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setGameOver(false);
    setWinner('');
  }

  function addLog(message) {
    setLogs(function (oldLogs) {
      return [message, ...oldLogs];
    });
  }

  function checkWinner(newPlayerHealth, newMonsterHealth) {
    if (newMonsterHealth <= 0 && newPlayerHealth <= 0) {
      setGameOver(true);
      setWinner('draw');
      addLog('Both you and Monster have 0 health. It is a draw!');
      return true;
    }

    if (newMonsterHealth <= 0) {
      setGameOver(true);
      setWinner('player');
      addLog('You won! Monster health is 0.');
      return true;
    }

    if (newPlayerHealth <= 0) {
      setGameOver(true);
      setWinner('monster');
      addLog('You lost! Your health is 0.');
      return true;
    }

    return false;
  }

  function monsterAttack(currentPlayerHealth) {
    var monsterDamage = getRandomNumber(1, 20);
    var newPlayerHealth = currentPlayerHealth - monsterDamage;

    if (newPlayerHealth < 0) {
      newPlayerHealth = 0;
    }

    setPlayerHealth(newPlayerHealth);
    addLog('Monster attacked you for ' + monsterDamage + '%');

    return newPlayerHealth;
  }

  function attack() {
    if (gameOver) {
      return;
    }

    var playerDamage = getRandomNumber(1, 10);
    var newMonsterHealth = monsterHealth - playerDamage;

    if (newMonsterHealth < 0) {
      newMonsterHealth = 0;
    }

    setMonsterHealth(newMonsterHealth);
    addLog('You attacked Monster for ' + playerDamage + '%');

    if (checkWinner(playerHealth, newMonsterHealth)) {
      return;
    }

    var newPlayerHealth = monsterAttack(playerHealth);
    checkWinner(newPlayerHealth, newMonsterHealth);
  }

  function specialAttack() {
    if (gameOver) {
      return;
    }

    if (playerHealth <= 90) {
      addLog('Special Attack only works when your health is above 90%');
      return;
    }

    var playerDamage = getRandomNumber(10, 20);
    var newMonsterHealth = monsterHealth - playerDamage;

    if (newMonsterHealth < 0) {
      newMonsterHealth = 0;
    }

    setMonsterHealth(newMonsterHealth);
    addLog('You used Special Attack on Monster for ' + playerDamage + '%');

    if (checkWinner(playerHealth, newMonsterHealth)) {
      return;
    }

    var newPlayerHealth = monsterAttack(playerHealth);
    checkWinner(newPlayerHealth, newMonsterHealth);
  }

  function heal() {
    if (gameOver) {
      return;
    }

    var newPlayerHealth = playerHealth + 10;

    if (newPlayerHealth > 100) {
      newPlayerHealth = 100;
    }

    setPlayerHealth(newPlayerHealth);
    addLog('You healed yourself by 10%');

    var healthAfterMonster = monsterAttack(newPlayerHealth);
    checkWinner(healthAfterMonster, monsterHealth);
  }

  function giveUp() {
    setGameOver(true);
    setWinner('giveup');
    addLog('You gave up. Game over.');
  }

  return (
    <div className="monster-game">
      <h1>Monster Game</h1>

      {!gameStarted && (
        <button className="btn start-btn" onClick={startGame}>
          Start
        </button>
      )}

      {gameStarted && (
        <div>
          <div className="health-bars">
            <div className="health-box">
              <h3>You</h3>
              <div className="bar-bg">
                <div
                  className="bar-fill player-bar"
                  style={{ width: playerHealth + '%' }}
                ></div>
              </div>
              <p>{playerHealth}%</p>
            </div>

            <div className="health-box">
              <h3>Monster</h3>
              <div className="bar-bg">
                <div
                  className="bar-fill monster-bar"
                  style={{ width: monsterHealth + '%' }}
                ></div>
              </div>
              <p>{monsterHealth}%</p>
            </div>
          </div>

          {!gameOver && (
            <div className="action-buttons">
              <button className="btn attack-btn" onClick={attack}>
                Attack
              </button>
              <button
                className="btn special-btn"
                onClick={specialAttack}
                disabled={playerHealth <= 90}
              >
                Special Attack
              </button>
              <button className="btn heal-btn" onClick={heal}>
                Heal
              </button>
              <button className="btn giveup-btn" onClick={giveUp}>
                Give Up
              </button>
            </div>
          )}

          {gameOver && (
            <div className="game-over">
              {winner === 'player' && <h2>You Won!</h2>}
              {winner === 'monster' && <h2>Monster Won!</h2>}
              {winner === 'draw' && <h2>Draw!</h2>}
              {winner === 'giveup' && <h2>You Gave Up</h2>}
              <button className="btn start-btn" onClick={startGame}>
                Start New Game
              </button>
            </div>
          )}

          <div className="logs">
            <h3>Move Log</h3>
            {logs.length === 0 && <p>No moves yet.</p>}
            <ul>
              {logs.map(function (log, index) {
                return <li key={index}>{log}</li>;
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default MonsterGame;
