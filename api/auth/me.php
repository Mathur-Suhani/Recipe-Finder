<?php
require_once __DIR__ . '/../db.php';

// Very simple token: base64 of JSON { uid, email, ts }
// XAMPP/Apache can hide Authorization; fetch it from several places
$authHeader = '';
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
  $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
} elseif (isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
  $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
} elseif (function_exists('getallheaders')) {
  $headers = getallheaders();
  // Normalize header keys to lowercase for case-insensitive lookup
  $normalized = [];
  foreach ($headers as $k => $v) { $normalized[strtolower($k)] = $v; }
  if (isset($normalized['authorization'])) {
    $authHeader = $normalized['authorization'];
  }
}

if (!preg_match('/Bearer\s+(.+)/', $authHeader, $matches)) {
  http_response_code(401);
  send_json(['error' => 'Unauthorized']);
}

$token = $matches[1];
$payload = json_decode(base64_decode($token), true);
if (!$payload || !isset($payload['uid'])) {
  http_response_code(401);
  send_json(['error' => 'Invalid token']);
}

$uid = (int)$payload['uid'];
$stmt = $mysqli->prepare('SELECT id, name, email, created_at FROM users WHERE id = ? LIMIT 1');
$stmt->bind_param('i', $uid);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();
if (!$user) {
  http_response_code(404);
  send_json(['error' => 'User not found']);
}

send_json(['user' => ['id' => (int)$user['id'], 'name' => $user['name'], 'email' => $user['email'], 'createdAt' => $user['created_at']]]);
?>


