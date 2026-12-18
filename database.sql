CREATE DATABASE IF NOT EXISTS imposter_game
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE imposter_game;

CREATE TABLE IF NOT EXISTS scores (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  player_name VARCHAR(18) NOT NULL,
  score INT UNSIGNED NOT NULL,
  correct_answers TINYINT UNSIGNED NOT NULL,
  difficulty ENUM('easy','medium','hard') NOT NULL,
  played_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX leaderboard_idx (score DESC, correct_answers DESC, played_at ASC)
);
