<?php
// history.php - 2.2.10, 2.2.9
require_once 'db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit;
}

$user_id = $_SESSION['user_id'];

// Fetch history
$stmt = $pdo->prepare("
    SELECT br.*, b.title, b.author 
    FROM borrow_records br 
    JOIN books b ON br.book_id = b.book_id 
    WHERE br.user_id = ? 
    ORDER BY br.borrow_date DESC
");
$stmt->execute([$user_id]);
$records = $stmt->fetchAll();
?>
<?php require 'header.php'; ?>

<div class="mb-4">
    <h2 class="text-xl font-bold mb-4 text-gray-800">My Borrow History</h2>
    
    <div class="space-y-4">
        <?php if(count($records) == 0): ?>
            <p class="text-gray-500 text-center py-8">No borrow history yet.</p>
        <?php endif; ?>

        <?php foreach($records as $record): ?>
            <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h3 class="font-bold text-gray-800"><?php echo htmlspecialchars($record['title']); ?></h3>
                        <p class="text-sm text-gray-500"><?php echo htmlspecialchars($record['author']); ?></p>
                    </div>
                    <?php if($record['status'] == 'borrowed'): ?>
                        <span class="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-semibold">Borrowed</span>
                    <?php else: ?>
                        <span class="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full font-semibold">Returned</span>
                    <?php endif; ?>
                </div>
                
                <div class="text-xs text-gray-500 border-t pt-2 mt-2 flex justify-between items-center">
                    <div>
                        <p>Borrowed: <?php echo date('d M Y', strtotime($record['borrow_date'])); ?></p>
                        <?php if($record['return_date']): ?>
                            <p>Returned: <?php echo date('d M Y', strtotime($record['return_date'])); ?></p>
                        <?php endif; ?>
                    </div>
                    
                    <?php if($record['status'] == 'borrowed'): ?>
                        <form action="return.php" method="POST">
                            <input type="hidden" name="record_id" value="<?php echo $record['record_id']; ?>">
                            <button type="submit" class="bg-gray-800 text-white text-xs px-3 py-1 rounded hover:bg-black transition">
                                Return Book
                            </button>
                        </form>
                    <?php endif; ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>

<?php require 'footer.php'; ?>
