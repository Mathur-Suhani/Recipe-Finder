<?php
require_once __DIR__ . '/db.php';

$result = $mysqli->query('SELECT id, name, image, description, ingredients, directions, category, prep_time AS prepTime, cook_time AS cookTime, additional_time AS additionalTime, total_time AS totalTime, servings FROM fast_foods ORDER BY id DESC');

$items = [];
if ($result) {
  while ($row = $result->fetch_assoc()) {
    if (isset($row['servings'])) { $row['servings'] = (int)$row['servings']; }
    $items[] = $row;
  }
}

send_json($items);
?>