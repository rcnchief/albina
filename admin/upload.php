<?php
// Простой загрузчик фото для админ-панели
// Внимание: на реальном сайте добавьте проверку пароля!
header('Content-Type: application/json; charset=utf-8');

$uploadDir = __DIR__ . '/photos/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Проверка наличия файла
if (!isset($_FILES['photo']) || $_FILES['photo']['error'] !== UPLOAD_ERR_OK) {
    echo json_encode(['ok' => false, 'error' => 'Файл не загружен']);
    exit;
}

$file = $_FILES['photo'];
$caption = trim($_POST['caption'] ?? '');

// Разрешённые расширения
$allowed = ['jpg','jpeg','png','webp'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if (!in_array($ext, $allowed)) {
    echo json_encode(['ok' => false, 'error' => 'Разрешены только jpg, png, webp']);
    exit;
}

// Новое имя файла: photoN.ext, где N — следующий номер
$existing = glob($uploadDir . 'photo*.{jpg,jpeg,png,webp}', GLOB_BRACE);
$maxNum = 0;
foreach ($existing as $f) {
    $name = basename($f);
    if (preg_match('/photo(\d+)\.(jpg|jpeg|png|webp)$/i', $name, $m)) {
        $num = intval($m[1]);
        if ($num > $maxNum) $maxNum = $num;
    }
}
$newNum = $maxNum + 1;
$newName = 'photo' . $newNum . '.' . $ext;

// Перемещаем файл
if (move_uploaded_file($file['tmp_name'], $uploadDir . $newName)) {
    echo json_encode(['ok' => true, 'filename' => $newName, 'caption' => $caption]);
} else {
    echo json_encode(['ok' => false, 'error' => 'Не удалось сохранить файл']);
}
?>
