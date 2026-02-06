<?php
// fix_password.php
require_once 'db.php';

$username = 'admin';
$new_password = '111111';
$hash = password_hash($new_password, PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE username = ?");
    $stmt->execute([$hash, $username]);
    echo "<h1>Success</h1>";
    echo "<p>Password for user <b>$username</b> has been updated to hash of <b>$new_password</b>.</p>";
    echo "<p>You can now <a href='login.php'>Login</a> with password: 111111</p>";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
