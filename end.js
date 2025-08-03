// end.js

document.addEventListener('DOMContentLoaded', () => {
  const username = document.getElementById('username');
  const saveScoreBtn = document.getElementById('saveScoreBtn');
  const finalScore = document.getElementById('finalScore');
  const mostRecentScore = localStorage.getItem('mostRecentScore') || 0;
  const highScores = JSON.parse(localStorage.getItem('highScores')) || [];
  const MAX_HIGH_SCORES = 5;

  finalScore.textContent = `Your Score: ${mostRecentScore}`;

  username.addEventListener('input', () => {
    saveScoreBtn.disabled = !username.value.trim();
  });

  document.getElementById('scoreForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const score = {
      score: Number(mostRecentScore),
      name: username.value.trim(),
    };

    highScores.push(score);
    highScores.sort((a, b) => b.score - a.score);
    if (highScores.length > MAX_HIGH_SCORES) {
      highScores.splice(MAX_HIGH_SCORES);
    }

    localStorage.setItem('highScores', JSON.stringify(highScores));
    window.location.assign('./highscores.html');
  });
});
