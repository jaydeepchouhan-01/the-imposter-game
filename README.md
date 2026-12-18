# The Imposter – Mystery Logic Game

A browser-based odd-one-out detective game built with HTML5, CSS3, JavaScript, PHP and MySQL.

## Features
- 10 rounds per game, selected randomly from the chosen difficulty's question bank.
- No repeated questions within one game.
- Easy, Medium and Hard levels with different timers.
- Four shuffled answer choices per round.
- Score, speed bonus, hint penalty and final accuracy.
- PHP + MySQL leaderboard.

## Run locally with XAMPP
1. Install and open XAMPP.
2. Start **Apache** and **MySQL**.
3. Copy the `the_imposter_game` folder into `C:\xampp\htdocs\`.
4. Open `http://localhost/phpmyadmin`.
5. Choose **Import**, select `database.sql`, and click **Import**.
6. Check `config.php`. The default XAMPP settings are usually host `localhost`, database `imposter_game`, user `root`, and blank password.
7. Open `http://localhost/the_imposter_game/` in your browser.

## Scoring
- Correct answer: 10 points.
- Correct answer in the first 5 seconds of a round: +5 speed bonus.
- Hint: −5 points.
- Incorrect answer or timeout: 0 points.
- Maximum base + speed score is 150, less hint penalties.

## Publishing online
Upload the project to a PHP-supported host, create a MySQL database there, import `database.sql` (or run its table creation statements in the database), and update `config.php` with the host's database credentials. Upload all files while preserving the `assets` folder. Test the public URL after deployment.

GitHub Pages alone cannot run PHP. Use a PHP-compatible host for the complete game and leaderboard.

## Project structure
- `index.php` – game screens and layout
- `assets/style.css` – visual design
- `assets/game.js` – rounds, timer, questions and scoring
- `api.php` – PHP endpoints for saving scores and reading leaderboard
- `config.php` – database connection settings
- `database.sql` – database and table setup
