<?php
require_once 'db.php';
header('Content-Type: text/html; charset=utf-8');

// Update specific books with better placeholders
try {
    // Ancient Book
    $stmt = $pdo->prepare("UPDATE books SET cover_image = 'https://placehold.co/200x300/e2e8f0/1e293b?text=Ancient+Book' WHERE title LIKE ?");
    $stmt->execute(['%หนังสือโบราณ%']);
    
    // Cthulhu
    $stmt = $pdo->prepare("UPDATE books SET cover_image = 'https://placehold.co/200x300/1e293b/ffffff?text=Cthulhu' WHERE title LIKE '%Cthulhu%'");
    $stmt->execute();
    
    echo "<h1>Covers Updated</h1>";
    echo "<p>Updated placeholder images for better visibility.</p>";
    echo "<a href='index.php'>Go Home</a>";
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
