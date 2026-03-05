<?php
require_once __DIR__ . '/../db.php';

// Simple CRUD for users table
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
  $result = $mysqli->query('SELECT id, name, email, created_at FROM users ORDER BY id DESC');
  $rows = [];
  while ($row = $result->fetch_assoc()) {
    $rows[] = [
      'id' => (int)$row['id'],
      'name' => $row['name'],
      'email' => $row['email'],
      'createdAt' => $row['created_at']
    ];
  }
  send_json($rows);
}

// Expect JSON body for POST operations
$raw = file_get_contents('php://input');
$data = json_decode($raw, true) ?: [];
$action = isset($data['action']) ? $data['action'] : '';

if ($method === 'POST' && $action === 'create') {
  $name = trim($data['name'] ?? '');
  $email = trim($data['email'] ?? '');
  $password = $data['password'] ?? '';
  if ($name === '' || $email === '' || $password === '') {
    http_response_code(422);
    send_json(['error' => 'Missing fields']);
  }
  $hash = password_hash($password, PASSWORD_BCRYPT);
  $stmt = $mysqli->prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
  $stmt->bind_param('sss', $name, $email, $hash);
  if (!$stmt->execute()) {
    http_response_code(400);
    send_json(['error' => 'Insert failed', 'details' => $stmt->error]);
  }
  send_json(['id' => $stmt->insert_id]);
}

if ($method === 'POST' && $action === 'update') {
  $id = (int)($data['id'] ?? 0);
  $name = trim($data['name'] ?? '');
  $email = trim($data['email'] ?? '');
  if ($id <= 0 || $name === '' || $email === '') {
    http_response_code(422);
    send_json(['error' => 'Missing fields']);
  }
  $stmt = $mysqli->prepare('UPDATE users SET name = ?, email = ? WHERE id = ?');
  $stmt->bind_param('ssi', $name, $email, $id);
  if (!$stmt->execute()) {
    http_response_code(400);
    send_json(['error' => 'Update failed', 'details' => $stmt->error]);
  }
  send_json(['ok' => true]);
}

if ($method === 'POST' && $action === 'delete') {
  $id = (int)($data['id'] ?? 0);
  if ($id <= 0) {
    http_response_code(422);
    send_json(['error' => 'Missing id']);
  }
  $stmt = $mysqli->prepare('DELETE FROM users WHERE id = ?');
  $stmt->bind_param('i', $id);
  if (!$stmt->execute()) {
    http_response_code(400);
    send_json(['error' => 'Delete failed', 'details' => $stmt->error]);
  }
  send_json(['ok' => true]);
}

http_response_code(405);
send_json(['error' => 'Method not allowed']);
?>


