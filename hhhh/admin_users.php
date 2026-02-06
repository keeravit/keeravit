<?php
// admin_users.php - 2.2.12
require_once 'db.php';
session_start();

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit;
}

$stmt = $pdo->query("SELECT * FROM users ORDER BY user_id DESC");
$users = $stmt->fetchAll();
?>
<?php require 'header.php'; ?>

<div class="mb-4">
    <div class="flex items-center mb-4">
        <a href="admin_dashboard.php" class="mr-2 text-gray-500 hover:text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
        </a>
        <h2 class="text-xl font-bold text-gray-800">User List</h2>
    </div>

    <div class="space-y-3">
        <?php foreach($users as $user): ?>
            <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h3 class="font-bold text-gray-800"><?php echo htmlspecialchars($user['full_name']); ?></h3>
                    <p class="text-sm text-gray-500">@<?php echo htmlspecialchars($user['username']); ?></p>
                </div>
                <div class="flex flex-col items-end">
                    <span class="text-xs text-gray-400"><?php echo date('d M Y', strtotime($user['created_at'])); ?></span>
                    <?php if($user['role'] == 'admin'): ?>
                        <span class="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full font-bold mt-1">Admin</span>
                    <?php else: ?>
                        <span class="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full mt-1">User</span>
                    <?php endif; ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>

<?php require 'footer.php'; ?>
