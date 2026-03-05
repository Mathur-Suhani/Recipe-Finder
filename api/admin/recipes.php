<?php
require_once __DIR__ . '/../db.php';

// Tables map
$tables = [
  'desserts' => 'desserts',
  'meals' => 'meals',
  'fast-food' => 'fast_foods'
];

function normalize_type($t) {
  return isset($GLOBALS['tables'][$t]) ? $t : '';
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
  $type = normalize_type($_GET['type'] ?? '');
  if ($type === '') { http_response_code(422); send_json(['error' => 'Invalid type']); }
  $table = $tables[$type];
  $result = $mysqli->query("SELECT id, name, image, category FROM `$table` ORDER BY id DESC");
  $rows = [];
  while ($row = $result->fetch_assoc()) {
    $rows[] = [
      'id' => (int)$row['id'],
      'name' => $row['name'],
      'image' => $row['image'],
      'category' => $row['category']
    ];
  }
  send_json($rows);
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true) ?: [];
$action = $data['action'] ?? '';
$type = normalize_type($data['type'] ?? '');
if ($type === '') { http_response_code(422); send_json(['error' => 'Invalid type']); }
$table = $tables[$type];

if ($method === 'POST' && $action === 'create') {
  $name = trim($data['name'] ?? '');
  $image = $data['image'] ?? null;
  $category = $data['category'] ?? null;
  $description = $data['description'] ?? null;
  $ingredients = $data['ingredients'] ?? null;
  $prepTime = $data['prepTime'] ?? null;
  $cookTime = $data['cookTime'] ?? null;
  $additionalTime = $data['additionalTime'] ?? null;
  $totalTime = $data['totalTime'] ?? null;
  $servings = isset($data['servings']) ? (int)$data['servings'] : null;
  if ($name === '') { http_response_code(422); send_json(['error' => 'Missing name']); }
  $stmt = $mysqli->prepare("INSERT INTO `$table` (name, image, description, ingredients, category, prep_time, cook_time, additional_time, total_time, servings) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
  $stmt->bind_param('sssssssssi', $name, $image, $description, $ingredients, $category, $prepTime, $cookTime, $additionalTime, $totalTime, $servings);
  if (!$stmt->execute()) { http_response_code(400); send_json(['error' => 'Insert failed', 'details' => $stmt->error]); }
  send_json(['id' => $stmt->insert_id]);
}

if ($method === 'POST' && $action === 'update') {
  $id = (int)($data['id'] ?? 0);
  $name = trim($data['name'] ?? '');
  $image = $data['image'] ?? null;
  $category = $data['category'] ?? null;
  $description = $data['description'] ?? null;
  $ingredients = $data['ingredients'] ?? null;
  $prepTime = $data['prepTime'] ?? null;
  $cookTime = $data['cookTime'] ?? null;
  $additionalTime = $data['additionalTime'] ?? null;
  $totalTime = $data['totalTime'] ?? null;
  $servings = isset($data['servings']) ? (int)$data['servings'] : null;
  if ($id <= 0 || $name === '') { http_response_code(422); send_json(['error' => 'Missing fields']); }
  $stmt = $mysqli->prepare("UPDATE `$table` SET name = ?, image = ?, description = ?, ingredients = ?, category = ?, prep_time = ?, cook_time = ?, additional_time = ?, total_time = ?, servings = ? WHERE id = ?");
  $stmt->bind_param('ssssssssiii', $name, $image, $description, $ingredients, $category, $prepTime, $cookTime, $additionalTime, $totalTime, $servings, $id);
  if (!$stmt->execute()) { http_response_code(400); send_json(['error' => 'Update failed', 'details' => $stmt->error]); }
  send_json(['ok' => true]);
}

if ($method === 'POST' && $action === 'delete') {
  $id = (int)($data['id'] ?? 0);
  if ($id <= 0) { http_response_code(422); send_json(['error' => 'Missing id']); }
  $stmt = $mysqli->prepare("DELETE FROM `$table` WHERE id = ?");
  $stmt->bind_param('i', $id);
  if (!$stmt->execute()) { http_response_code(400); send_json(['error' => 'Delete failed', 'details' => $stmt->error]); }
  send_json(['ok' => true]);
}

http_response_code(405);
send_json(['error' => 'Method not allowed']);
?>


