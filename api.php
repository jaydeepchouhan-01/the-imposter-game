<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/config.php';

function respond($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
    );

    $action = $_GET['action'] ?? '';
    if ($action === 'save') {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['success'=>false,'message'=>'POST required'], 405);
        $input = json_decode(file_get_contents('php://input'), true) ?? [];
        $name = trim(substr((string)($input['name'] ?? 'Detective'), 0, 18));
        $score = filter_var($input['score'] ?? null, FILTER_VALIDATE_INT);
        $correct = filter_var($input['correct'] ?? null, FILTER_VALIDATE_INT);
        $level = (string)($input['level'] ?? 'easy');
        if ($name === '' || $score === false || $correct === false || $score < 0 || $score > 250 || $correct < 0 || $correct > 10 || !in_array($level, ['easy','medium','hard'], true)) {
            respond(['success'=>false,'message'=>'Invalid score data'], 400);
        }
        $stmt = $pdo->prepare('INSERT INTO scores (player_name, score, correct_answers, difficulty) VALUES (?, ?, ?, ?)');
        $stmt->execute([$name, $score, $correct, $level]);
        respond(['success'=>true]);
    }

    if ($action === 'leaderboard') {
        $stmt = $pdo->query('SELECT player_name, score, correct_answers, difficulty, DATE_FORMAT(played_at, "%d %b %Y") AS played_at FROM scores ORDER BY score DESC, correct_answers DESC, played_at ASC LIMIT 10');
        respond(['success'=>true,'scores'=>$stmt->fetchAll()]);
    }
    respond(['success'=>false,'message'=>'Unknown action'], 400);
} catch (Throwable $e) {
    // Do not expose database credentials or server internals to players.
    respond(['success'=>false,'message'=>'Database connection failed. Check config.php and import database.sql.'], 500);
}
