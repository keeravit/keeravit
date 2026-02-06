<?php
// admin_add_book.php - 2.2.13
require_once 'db.php';
session_start();

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = trim($_POST['title']);
    $author = trim($_POST['author']);

    $stmt = $pdo->prepare("INSERT INTO books (title, author, status) VALUES (?, ?, 'available')");
    if ($stmt->execute([$title, $author])) {
        $_SESSION['success'] = "Book added successfully!";
        header("Location: admin_dashboard.php");
        exit;
    } else {
        $_SESSION['error'] = "Failed to add book.";
    }
}
?>
<?php require 'header.php'; ?>

<div class="mb-4">
    <div class="flex items-center mb-4">
        <a href="admin_dashboard.php" class="mr-2 text-gray-500 hover:text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
        </a>
        <h2 class="text-xl font-bold text-gray-800">Add New Book</h2>
    </div>

    <form method="POST" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Book Title</label>
            <input type="text" name="title" required
                class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        
        <div class="mb-6">
            <label class="block text-gray-700 text-sm font-bold mb-2">Author</label>
            <input type="text" name="author" required
                class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        
        <button type="submit" 
            class="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300">
            Save Book
        </button>
    </form>
</div>

<?php require 'footer.php'; ?>
