<?php
require_once 'db.php';

$books = [
    [
        'title' => 'คุณวิเศษแห่งหนังสือโบราณ',
        'author' => 'พลตรี หม่อมราชวงศ์ศุภวัฒย์ เกษมศรี',
        'cover' => 'default_book.png' // Utilizing default for now
    ],
    [
        'title' => 'The Call of Cthulhu',
        'author' => 'H.P. Lovecraft',
        'cover' => 'default_book.png'
    ]
];

echo "<h1>Adding Books...</h1>";

foreach ($books as $book) {
    try {
        $stmt = $pdo->prepare("INSERT INTO books (title, author, cover_image, status) VALUES (?, ?, ?, 'available')");
        $stmt->execute([$book['title'], $book['author'], $book['cover']]);
        echo "<div style='color:green; margin:10px; border:1px solid green; padding:10px;'>";
        echo "<b>Added:</b> " . htmlspecialchars($book['title']) . "<br>";
        echo "<b>Author:</b> " . htmlspecialchars($book['author']);
        echo "</div>";
    } catch (PDOException $e) {
        echo "<div style='color:red;'>Error adding " . htmlspecialchars($book['title']) . ": " . $e->getMessage() . "</div>";
    }
}

echo "<br><a href='index.php'>Go to Home Page to see them</a>";
?>
