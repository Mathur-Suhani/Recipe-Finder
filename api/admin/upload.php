<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['error' => 'Method not allowed']);
  exit;
}

if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
  http_response_code(400);
  echo json_encode(['error' => 'No file uploaded or upload error']);
  exit;
}

$file = $_FILES['image'];
$allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
$maxSize = 5 * 1024 * 1024; // 5MB

if (!in_array($file['type'], $allowedTypes)) {
  http_response_code(400);
  echo json_encode(['error' => 'Invalid file type. Allowed: JPG, PNG, GIF, WEBP']);
  exit;
}

if ($file['size'] > $maxSize) {
  http_response_code(400);
  echo json_encode(['error' => 'File too large. Max size: 5MB']);
  exit;
}

$uploadDir = __DIR__ . '/../../assets/images/';
if (!is_dir($uploadDir)) {
  mkdir($uploadDir, 0755, true);
}

$ext = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'recipe_' . time() . '_' . uniqid() . '.' . $ext;
$targetPath = $uploadDir . $filename;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
  http_response_code(500);
  echo json_encode(['error' => 'Failed to save file']);
  exit;
}

$relativePath = 'assets/images/' . $filename;
echo json_encode(['path' => $relativePath, 'url' => 'http://localhost/recipe-book/' . $relativePath]);
?>

