<?php
// admin_borrowed.php - 2.2.14
require_once 'db.php';
session_start();

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit;
}

// Fetch all borrowed records
$stmt = $pdo->query("
    SELECT br.*, b.title, u.full_name 
    FROM borrow_records br 
    JOIN books b ON br.book_id = b.book_id 
    JOIN users u ON br.user_id = u.user_id 
    WHERE br.status = 'borrowed'
    ORDER BY br.borrow_date DESC
");
$records = $stmt->fetchAll();
?>
<?php require 'header.php'; ?>

<div class="mb-4">
    <div class="flex items-center mb-4">
        <a href="admin_dashboard.php" class="mr-2 text-gray-500 hover:text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
        </a>
        <h2 class="text-xl font-bold text-gray-800">Currently Borrowed</h2>
    </div>

    <div class="space-y-3">
        <?php if(count($records) == 0): ?>
            <p class="text-center text-gray-500 py-8">No books are currently borrowed.</p>
        <?php endif; ?>

        <?php foreach($records as $record): ?>
            <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div class="flex justify-between">
                    <div>
                        <h3 class="font-bold text-gray-800"><?php echo htmlspecialchars($record['title']); ?></h3>
                        <p class="text-sm text-blue-600 font-medium">Borrowed by: <?php echo htmlspecialchars($record['full_name']); ?></p>
                        <p class="text-xs text-gray-500 mt-1">Date: <?php echo date('d M Y H:i', strtotime($record['borrow_date'])); ?></p>
                    </div>
                </div>
                <div class="mt-3 border-t pt-2">
                     <form action="return.php" method="POST">
                        <input type="hidden" name="record_id" value="<?php echo $record['record_id']; ?>">
                        <button type="submit" class="w-full bg-gray-100 text-gray-700 text-sm py-2 rounded hover:bg-gray-200 transition">
                            Mark as Returned
                        </button>
                    </form>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>

<?php require 'footer.php'; ?>
