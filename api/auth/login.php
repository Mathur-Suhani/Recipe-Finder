<?php
require_once __DIR__ . '/../db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  send_json(['error' => 'Method not allowed']);
}

$input = json_decode(file_get_contents('php://input'), true);
$email = isset($input['email']) ? strtolower(trim($input['email'])) : '';
$password = isset($input['password']) ? trim($input['password']) : '';

if ($email === '' || $password === '') {
  http_response_code(400);
  send_json(['error' => 'Email and password are required']);
}

$stmt = $mysqli->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1');
$stmt->bind_param('s', $email);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if (!$user) {
  http_response_code(401);
  send_json(['error' => 'Email not found']);
}

if (!password_verify($password, $user['password_hash'])) {
  http_response_code(401);
  send_json(['error' => 'Incorrect password']);
}

$token = base64_encode(json_encode(['uid' => (int)$user['id'], 'email' => $user['email'], 'ts' => time()]));
send_json(['token' => $token, 'user' => ['id' => (int)$user['id'], 'name' => $user['name'], 'email' => $user['email']]]);
?>


