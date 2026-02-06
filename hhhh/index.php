<?php
// index.php - 2.2.3, 2.2.6, 2.2.7
require_once 'db.php';
session_start();

// Fetch books
try {
    $stmt = $pdo->query("SELECT * FROM books ORDER BY book_id DESC");
    $books = $stmt->fetchAll();
} catch (PDOException $e) {
    // If table or column missing, prompt to run setup
    echo "<div style='font-family:sans-serif; text-align:center; padding:50px;'>";
    echo "<h1 style='color:red;'>Database Error Detected</h1>";
    echo "<p>Your database structure is incorrect (Missing Columns).</p>";
    echo "<p>Error: " . htmlspecialchars($e->getMessage()) . "</p>";
    echo "<form action='setup.php' method='POST'>";
    echo "<button type='submit' name='reset' style='background:#2563eb; color:white; padding:15px 30px; border:none; border-radius:8px; font-size:18px; cursor:pointer;'>";
    echo "Click Here to Fix Database (Auto-Repair)";
    echo "</button>";
    echo "</form>";
    echo "</div>";
    exit;
}
?>
<?php require 'header.php'; ?>

<div class="mb-4">
    <h2 class="text-xl font-bold mb-4 text-gray-800">Available Books</h2>
    
    <div class="space-y-4">
        <?php foreach($books as $book): ?>
            <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center gap-4">
                <!-- Book Cover -->
                <div class="flex-shrink-0">
                    <img src="<?php echo !empty($book['cover_image']) && file_exists($book['cover_image']) ? htmlspecialchars($book['cover_image']) : 'https://placehold.co/100x150?text=No+Cover'; ?>" 
                         alt="Cover" 
                         class="w-16 h-24 object-cover rounded shadow-sm bg-gray-200">
                </div>

                <div class="flex-1">
                    <h3 class="font-bold text-gray-800 text-lg leading-tight mb-1"><?php echo htmlspecialchars($book['title']); ?></h3>
                    <p class="text-sm text-gray-500 mb-2">Author: <?php echo htmlspecialchars($book['author']); ?></p>
                    <div>
                        <?php if($book['status'] == 'available'): ?>
                            <span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">Available</span>
                        <?php else: ?>
                            <span class="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-semibold">Borrowed</span>
                        <?php endif; ?>
                    </div>
                </div>
                
                <div>
                    <?php if($book['status'] == 'available'): ?>
                        <?php if(isset($_SESSION['user_id'])): ?>
                            <form action="borrow.php" method="POST">
                                <input type="hidden" name="book_id" value="<?php echo $book['book_id']; ?>">
                                <button type="submit" class="bg-blue-600 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-700 transition">
                                    Borrow
                                </button>
                            </form>
                        <?php else: ?>
                            <a href="login.php" class="bg-gray-200 text-gray-600 text-sm px-4 py-2 rounded-full hover:bg-gray-300">
                                Login
                            </a>
                        <?php endif; ?>
                    <?php else: ?>
                        <button disabled class="bg-gray-100 text-gray-400 text-sm px-4 py-2 rounded-full cursor-not-allowed">
                            Unavailable
                        </button>
                    <?php endif; ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>

<?php require 'footer.php'; ?>
