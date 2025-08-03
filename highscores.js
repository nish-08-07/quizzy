// highscores.js

document.addEventListener('DOMContentLoaded', () => {
  const highScoresList = document.getElementById('highScoresList');
  const highScores = JSON.parse(localStorage.getItem('highScores')) || [];

  if (highScores.length === 0) {
    highScoresList.innerHTML = `<li class="text-gray-500 p-4">No high scores yet. Play the quiz to add your score!</li>`;
  } else {
    highScoresList.innerHTML = highScores
      .map((score, index) => {
        return `
          <li>
            <span>${index + 1}. ${escapeHtml(score.name)}</span>
            <span>${score.score}</span>
          </li>
        `;
      })
      .join('');
  }
});

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, function (m) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[m];
  });
}
