<?php
session_start();
header('Content-Type: application/json');

define('USERS_DB', 'users.json');

function getUsers() {
    if (!file_exists(USERS_DB)) return [];
    return json_decode(file_get_contents(USERS_DB), true) ?: [];
}

function saveUsers($users) {
    file_put_contents(USERS_DB, json_encode($users, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

$input = json_decode(file_get_contents('php://input'), true);
$action = $input['action'] ?? '';

if ($action === 'register') {
    $name = trim($input['name'] ?? '');
    $email = trim($input['email'] ?? '');
    $password = $input['password'] ?? '';
    
    if (empty($name) || empty($email) || empty($password)) {
        echo json_encode(['success' => false, 'error' => 'جميع الحقول مطلوبة']);
        exit;
    }
    
    $users = getUsers();
    foreach ($users as $user) {
        if ($user['email'] === $email) {
            echo json_encode(['success' => false, 'error' => 'البريد الإلكتروني مسجل مسبقاً']);
            exit;
        }
    }
    
    $newUser = [
        'id' => uniqid(),
        'name' => $name,
        'email' => $email,
        'password' => password_hash($password, PASSWORD_DEFAULT),
        'balance' => 50000,
        'transactions' => [],
        'created_at' => date('Y-m-d H:i:s')
    ];
    
    $users[] = $newUser;
    saveUsers($users);
    
    unset($newUser['password']);
    $_SESSION['user'] = $newUser;
    
    echo json_encode(['success' => true, 'user' => $newUser]);
    exit;
}

if ($action === 'login') {
    $email = trim($input['email'] ?? '');
    $password = $input['password'] ?? '';
    
    if (empty($email) || empty($password)) {
        echo json_encode(['success' => false, 'error' => 'جميع الحقول مطلوبة']);
        exit;
    }
    
    $users = getUsers();
    foreach ($users as $user) {
        if ($user['email'] === $email && password_verify($password, $user['password'])) {
            unset($user['password']);
            $_SESSION['user'] = $user;
            echo json_encode(['success' => true, 'user' => $user]);
            exit;
        }
    }
    
    echo json_encode(['success' => false, 'error' => 'البريد الإلكتروني أو كلمة المرور غير صحيحة']);
    exit;
}

echo json_encode(['success' => false, 'error' => 'طلب غير صالح']);
?>
