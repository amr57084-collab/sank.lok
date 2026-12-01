'use strict';

(() => {
  const ROUND_SECONDS = 30;
  const scoreElement = document.querySelector('#score');
  const timeElement = document.querySelector('#time');
  const bestElement = document.querySelector('#best-score');
  const finalScoreElement = document.querySelector('#final-score');
  const progress = document.querySelector('#progress-fill');
  const progressTrack = document.querySelector('.progress-track');
  const playfield = document.querySelector('#playfield');
  const star = document.querySelector('#star-target');
  const message = document.querySelector('#field-message');
  const gameOver = document.querySelector('#game-over');
  const startButton = document.querySelector('#start-button');
  const toast = document.querySelector('#toast');
  const formatter = new Intl.NumberFormat('ar');

  let score = 0;
  let secondsLeft = ROUND_SECONDS;
  let timerId = null;
  let toastId = null;

  function readBestScore() {
    try {
      const stored = Number.parseInt(localStorage.getItem('nova-world-best-score') || '0', 10);
      return Number.isFinite(stored) && stored > 0 ? stored : 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(value) {
    try { localStorage.setItem('nova-world-best-score', String(value)); } catch { /* Storage can be disabled. */ }
  }

  let bestScore = readBestScore();
  bestElement.textContent = formatter.format(bestScore);

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    window.clearTimeout(toastId);
    toastId = window.setTimeout(() => toast.classList.remove('show'), 1500);
  }

  function moveStar() {
    const bounds = playfield.getBoundingClientRect();
    const margin = 38;
    const availableX = Math.max(0, bounds.width - margin * 2);
    const availableY = Math.max(0, bounds.height - margin * 2);
    const x = margin + Math.random() * availableX;
    const y = margin + Math.random() * availableY;
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
  }

  function finishGame() {
    window.clearInterval(timerId);
    timerId = null;
    secondsLeft = 0;
    timeElement.textContent = formatter.format(0);
    progress.style.width = '0%';
    progressTrack.setAttribute('aria-valuenow', '0');
    star.hidden = true;
    playfield.classList.remove('is-playing');
    finalScoreElement.textContent = formatter.format(score);
    gameOver.hidden = false;
    startButton.innerHTML = '<span aria-hidden="true">↻</span> العب مرة أخرى';
    showToast(`أحسنت! جمعت ${formatter.format(score)} نجمة`);
  }

  function startGame() {
    window.clearInterval(timerId);
    score = 0;
    secondsLeft = ROUND_SECONDS;
    scoreElement.textContent = formatter.format(score);
    timeElement.textContent = formatter.format(secondsLeft);
    progress.style.width = '100%';
    progressTrack.setAttribute('aria-valuenow', String(ROUND_SECONDS));
    message.hidden = true;
    gameOver.hidden = true;
    star.hidden = false;
    playfield.classList.add('is-playing');
    startButton.innerHTML = '<span aria-hidden="true">●</span> اللعب جارٍ';
    startButton.disabled = true;
    startButton.classList.add('is-disabled');
    moveStar();
    star.focus({ preventScroll: true });

    timerId = window.setInterval(() => {
      secondsLeft -= 1;
      timeElement.textContent = formatter.format(secondsLeft);
      progress.style.width = `${(secondsLeft / ROUND_SECONDS) * 100}%`;
      progressTrack.setAttribute('aria-valuenow', String(secondsLeft));
      if (secondsLeft <= 0) finishGame();
    }, 1000);
  }

  star.addEventListener('click', () => {
    if (timerId === null) return;
    score += 1;
    scoreElement.textContent = formatter.format(score);
    if (score > bestScore) {
      bestScore = score;
      bestElement.textContent = formatter.format(bestScore);
      saveBestScore(bestScore);
    }
    moveStar();
  });

  startButton.addEventListener('click', startGame);
  window.addEventListener('resize', () => { if (timerId !== null) moveStar(); });

  // Re-enable the button when the round ends.
  const observer = new MutationObserver(() => {
    if (!gameOver.hidden) {
      startButton.disabled = false;
      startButton.classList.remove('is-disabled');
    }
  });
  observer.observe(gameOver, { attributes: true, attributeFilter: ['hidden'] });
})();
