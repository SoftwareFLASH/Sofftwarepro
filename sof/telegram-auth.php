<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// معلومات البوت - استبدل هذه القيم بقيمك الحقيقية
define('BOT_TOKEN', 'YOUR_BOT_TOKEN_HERE'); // ضع توكن البوت هنا
define('BOT_USERNAME', 'YOUR_BOT_USERNAME'); // ضع username البوت هنا

// ملف قاعدة البيانات البسيطة (JSON)
define('USERS_DB', 'users.json');

// دالة للتحقق من صحة البيانات القادمة من تيليغرام
function checkTelegramAuthorization($auth_data) {
    $check_hash = $auth_data['hash'];
    unset($auth_data['hash']);
    
    $data_check_arr = [];
    foreach ($auth_data as $key => $value) {
        $data_check_arr[] = $key . '=' . $value;
    }
    sort($data_check_arr);
    
    $data_check_string = implode("\n", $data_check_arr);
    $secret_key = hash('sha256', BOT_TOKEN, true);
    $hash = hash_hmac('sha256', $data_check_string, $secret_key);
    
    if (strcmp($hash, $check_hash) !== 0) {
        return false;
    }
    
    if ((time() - $auth_data['auth_date']) > 86400) {
        return false;
    }
    
    return true;
}

// دالة لقراءة قاعدة البيانات
function getUsers() {
    if (!file_exists(USERS_DB)) {
        return [];
    }
    $data = file_get_contents(USERS_DB);
    return json_decode($data, true) ?: [];
}

// دالة لحفظ قاعدة البيانات
function saveUsers($users) {
    file_put_contents(USERS_DB, json_encode($users, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

// دالة للبحث عن مستخدم
function findUser($telegram_id) {
    $users = getUsers();
    foreach ($users as $user) {
        if ($user['telegram_id'] == $telegram_id) {
            return $user;
        }
    }
    return null;
}

// دالة لإنشاء أو تحديث مستخدم
function createOrUpdateUser($telegram_data) {
    $users = getUsers();
    $telegram_id = $telegram_data['id'];
    
    // البحث عن المستخدم
    $user_index = -1;
    foreach ($users as $index => $user) {
        if ($user['telegram_id'] == $telegram_id) {
            $user_index = $index;
            break;
        }
    }
    
    $user_data = [
        'telegram_id' => $telegram_id,
        'username' => $telegram_data['username'] ?? '',
        'first_name' => $telegram_data['first_name'] ?? '',
        'last_name' => $telegram_data['last_name'] ?? '',
        'photo_url' => $telegram_data['photo_url'] ?? '',
        'balance' => 0,
        'transactions' => [],
        'created_at' => date('Y-m-d H:i:s'),
        'last_login' => date('Y-m-d H:i:s')
    ];
    
    if ($user_index >= 0) {
        // تحديث المستخدم الموجود
        $user_data['balance'] = $users[$user_index]['balance'];
        $user_data['transactions'] = $users[$user_index]['transactions'];
        $user_data['created_at'] = $users[$user_index]['created_at'];
        $users[$user_index] = $user_data;
    } else {
        // إنشاء مستخدم جديد
        $user_data['balance'] = 50000; // رصيد ابتدائي
        $users[] = $user_data;
    }
    
    saveUsers($users);
    return $user_data;
}

// معالجة طلب GET (من Telegram Widget)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $auth_data = $_GET;
    
    if (!isset($auth_data['hash'])) {
        echo json_encode(['success' => false, 'error' => 'No hash provided']);
        exit;
    }
    
    if (!checkTelegramAuthorization($auth_data)) {
        echo json_encode(['success' => false, 'error' => 'Invalid authorization']);
        exit;
    }
    
    $user = createOrUpdateUser($auth_data);
    
    // إنشاء جلسة
    session_start();
    $_SESSION['user_id'] = $user['telegram_id'];
    $_SESSION['user'] = $user;
    
    // إعادة التوجيه إلى لوحة التحكم
    header('Location: dashboard.html');
    exit;
}

// معالجة طلب POST (من JavaScript)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $json = file_get_contents('php://input');
    $auth_data = json_decode($json, true);
    
    if (!isset($auth_data['hash'])) {
        echo json_encode(['success' => false, 'error' => 'No hash provided']);
        exit;
    }
    
    if (!checkTelegramAuthorization($auth_data)) {
        echo json_encode(['success' => false, 'error' => 'Invalid authorization']);
        exit;
    }
    
    $user = createOrUpdateUser($auth_data);
    
    // إنشاء جلسة
    session_start();
    $_SESSION['user_id'] = $user['telegram_id'];
    $_SESSION['user'] = $user;
    
    echo json_encode([
        'success' => true,
        'user' => $user
    ]);
    exit;
}

echo json_encode(['success' => false, 'error' => 'Invalid request method']);
?>
