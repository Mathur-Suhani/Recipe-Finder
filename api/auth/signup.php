<?php
require_once __DIR__ . '/../db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  send_json(['error' => 'Method not allowed']);
}

$input = json_decode(file_get_contents('php://input'), true);
$name = isset($input['name']) ? trim($input['name']) : '';
$email = isset($input['email']) ? strtolower(trim($input['email'])) : '';
$password = isset($input['password']) ? trim($input['password']) : '';

if ($name === '' || $email === '' || $password === '') {
  http_response_code(400);
  send_json(['error' => 'Name, email and password are required']);
}

$hash = password_hash($password, PASSWORD_BCRYPT);

$stmt = $mysqli->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
if (!$stmt) {
  http_response_code(500);
  send_json(['error' => 'Failed to prepare statement']);
}
$stmt->bind_param('sss', $name, $email, $hash);
if (!$stmt->execute()) {
  if ($mysqli->errno === 1062) {
    http_response_code(409);
    send_json(['error' => 'Email already registered']);
  }
  http_response_code(500);
  send_json(['error' => 'Failed to create user']);
}

$userId = $stmt->insert_id;
$token = base64_encode(json_encode(['uid' => (int)$userId, 'email' => $email, 'ts' => time()]));
send_json(['token' => $token, 'user' => ['id' => (int)$userId, 'name' => $name, 'email' => $email]]);
?>


