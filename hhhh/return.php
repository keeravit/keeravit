<?php
// return.php - 2.2.9
require_once 'db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['record_id'])) {
    $record_id = $_POST['record_id'];
    $user_id = $_SESSION['user_id'];
    $role = $_SESSION['role'] ?? 'user';

    try {
        $pdo->beginTransaction();

        // 2.4.2 Fix: Logic Error - Ensure users can only return their own books
        if ($role === 'admin') {
             $stmt = $pdo->prepare("SELECT book_id, status FROM borrow_records WHERE record_id = ?");
             $stmt->execute([$record_id]);
        } else {
             $stmt = $pdo->prepare("SELECT book_id, status FROM borrow_records WHERE record_id = ? AND user_id = ?");
             $stmt->execute([$record_id, $user_id]);
        }
        
        $record = $stmt->fetch();

        if ($record && $record['status'] == 'borrowed') {
            $book_id = $record['book_id'];

            // Update record
            $updateRecord = $pdo->prepare("UPDATE borrow_records SET status = 'returned', return_date = NOW() WHERE record_id = ?");
            $updateRecord->execute([$record_id]);

            // Update book status
            $updateBook = $pdo->prepare("UPDATE books SET status = 'available' WHERE book_id = ?");
            $updateBook->execute([$book_id]);

            $pdo->commit();
            $_SESSION['success'] = "Book returned successfully!";
        } else {
            $_SESSION['error'] = "Invalid return request or unauthorized.";
        }
    } catch (Exception $e) {
        $pdo->rollBack();
        $_SESSION['error'] = "Error returning book: " . $e->getMessage();
    }
    
    // Redirect back to referring page if possible, else history
    if ($role === 'admin') {
        header("Location: admin_borrowed.php");
    } else {
        header("Location: history.php");
    }
    exit;
} else {
    header("Location: index.php");
}
?>
