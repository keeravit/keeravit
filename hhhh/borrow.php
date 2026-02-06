<?php
// borrow.php - 2.2.8
require_once 'db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['book_id'])) {
    $book_id = $_POST['book_id'];
    $user_id = $_SESSION['user_id'];

    try {
        $pdo->beginTransaction();

        // Check if available
        $stmt = $pdo->prepare("SELECT status FROM books WHERE book_id = ? FOR UPDATE");
        $stmt->execute([$book_id]);
        $book = $stmt->fetch();

        if ($book && $book['status'] == 'available') {
            // Update book status
            $update = $pdo->prepare("UPDATE books SET status = 'borrowed' WHERE book_id = ?");
            $update->execute([$book_id]);

            // Create record
            $insert = $pdo->prepare("INSERT INTO borrow_records (user_id, book_id) VALUES (?, ?)");
            $insert->execute([$user_id, $book_id]);

            $pdo->commit();
            $_SESSION['success'] = "Book borrowed successfully!";
            header("Location: history.php");
            exit;
        } else {
            $pdo->rollBack();
            $_SESSION['error'] = "Book is already borrowed.";
            header("Location: index.php");
            exit;
        }
    } catch (Exception $e) {
        $pdo->rollBack();
        $_SESSION['error'] = "Error borrowing book: " . $e->getMessage();
        header("Location: index.php");
        exit;
    }
} else {
    header("Location: index.php");
}
?>
