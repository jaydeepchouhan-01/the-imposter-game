<?php
// The Imposter - browser game. The game itself runs in JavaScript;
// PHP is used for saving and reading leaderboard scores.
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Imposter | Mystery Challenge</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="The Imposter home"><span class="brand-mark">✦</span> THE <b>IMPOSTER</b></a>
      <div class="top-tag">A MYSTERY LOGIC GAME</div>
    </header>

    <section id="welcome-screen" class="screen welcome-screen">
      <div class="eyebrow"><span class="pulse"></span> CASE FILES ARE OPEN</div>
      <h1>Can you spot<br><span>the imposter?</span></h1>
      <p class="lead">Four choices. One doesn't belong. Trust your instincts, connect the clues, and solve the case before time runs out.</p>
      <div class="name-entry">
        <label for="player-name">DETECTIVE NAME</label>
        <input id="player-name" maxlength="18" placeholder="Enter your name" autocomplete="off">
      </div>
      <div class="difficulty-wrap">
        <span class="field-label">CHOOSE YOUR CASE LEVEL</span>
        <div class="difficulty-options">
          <button class="difficulty active" data-level="easy"><span>🟢</span><b>Easy</b><small>15 sec / round</small></button>
          <button class="difficulty" data-level="medium"><span>🟡</span><b>Medium</b><small>12 sec / round</small></button>
          <button class="difficulty" data-level="hard"><span>🔴</span><b>Hard</b><small>10 sec / round</small></button>
        </div>
      </div>
      <button id="start-btn" class="primary-btn">START INVESTIGATION <span>→</span></button>
      <div class="welcome-foot"><span>10 UNIQUE ROUNDS</span><i></i><span>NO REPEATED CASES</span><i></i><span>BEAT THE CLOCK</span></div>
    </section>

    <section id="game-screen" class="screen game-screen hidden">
      <div class="game-heading">
        <div><div class="eyebrow">ACTIVE INVESTIGATION</div><h2>Find the odd one out</h2></div>
        <button id="quit-btn" class="text-btn">✕ Quit</button>
      </div>
      <div class="stats-grid">
        <div class="stat-card"><span>ROUND</span><strong id="round-stat">01 <small>/ 10</small></strong></div>
        <div class="stat-card"><span>YOUR SCORE</span><strong id="score-stat">000</strong></div>
        <div class="stat-card timer-card"><span>TIME LEFT</span><strong id="timer-stat">15s</strong><div class="timer-track"><div id="timer-bar"></div></div></div>
      </div>
      <div class="progress-track"><div id="progress-bar"></div></div>
      <div class="case-card">
        <div class="case-meta"><span id="category-label">CASE 01 · CATEGORY</span><span class="case-badge">🔎 CLASSIFY THE CLUES</span></div>
        <h3 id="question-text">Which item doesn't belong?</h3>
        <p class="question-hint">Study all four clues. One of them breaks the pattern.</p>
        <div id="answers" class="answers-grid"></div>
        <div class="game-actions">
          <button id="hint-btn" class="hint-btn">💡 Reveal a hint <span>(−5 pts)</span></button>
          <span id="feedback" class="feedback" aria-live="polite"></span>
        </div>
      </div>
      <div class="game-foot"><span>🧠 THINK SHARP, DETECTIVE</span><span>CASE PROGRESS SAVES AUTOMATICALLY</span></div>
    </section>

    <section id="result-screen" class="screen result-screen hidden">
      <div class="result-icon">🏆</div>
      <div class="eyebrow">INVESTIGATION COMPLETE</div>
      <h2 id="result-title">Case closed, Detective!</h2>
      <p id="result-message" class="lead">You uncovered the truth.</p>
      <div class="final-score"><span>FINAL SCORE</span><strong id="final-score">0</strong><small>POINTS</small></div>
      <div class="result-stats"><div><b id="correct-count">0/10</b><span>CASES SOLVED</span></div><div><b id="accuracy">0%</b><span>ACCURACY</span></div></div>
      <div id="save-status" class="save-status">Saving your score…</div>
      <div class="result-buttons"><button id="play-again-btn" class="primary-btn">PLAY AGAIN <span>↻</span></button><button id="leaderboard-btn" class="secondary-btn">VIEW LEADERBOARD</button></div>
    </section>

    <section id="leaderboard-screen" class="screen leaderboard-screen hidden">
      <div class="game-heading"><div><div class="eyebrow">HALL OF DETECTIVES</div><h2>Leaderboard</h2></div><button id="back-result-btn" class="text-btn">← Back</button></div>
      <p class="lead small-lead">The sharpest minds rise to the top.</p>
      <div id="leaderboard-list" class="leaderboard-list"><p class="empty-state">Loading scores…</p></div>
      <button id="leaderboard-play-btn" class="primary-btn">START A NEW CASE <span>→</span></button>
    </section>

    <footer class="footer"><span>THE IMPOSTER <b>·</b> THINK DIFFERENTLY</span><span>MADE FOR THE WEB</span></footer>
  </main>
  <script src="assets/game.js"></script>
</body>
</html>
