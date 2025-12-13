<?php
session_start();
header('Content-Type: application/json');

// التحقق من تسجيل الدخول
if (isset($_SESSION['user_id']) && isset($_SESSION['user'])) {
    echo json_encode([
        'authenticated' => true,
        'user' => $_SESSION['user']
    ]);
} else {
    echo json_encode([
        'authenticated' => false
    ]);
}
?>
