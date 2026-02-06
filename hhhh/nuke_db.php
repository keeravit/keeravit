<?php
// nuke_db.php
// Connect WITHOUT selecting a DB first
$host = 'localhost';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "Connected to MySQL root.\n";
    
    // NUCLEAR OPTION: Drop entire DB
    $pdo->exec("DROP DATABASE IF EXISTS library_db");
    echo "Dropped database library_db.\n";
    
    // Recreate DB
    $pdo->exec("CREATE DATABASE library_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    echo "Created database library_db.\n";
    
    // Select DB
    $pdo->exec("USE library_db");
    
    // Now run the creates
    // Remove the database creation lines from the SQL file content since we just did it
    $sql = file_get_contents('database.sql');
    
    // Simple way: just run the table creates
    // We can rely on our splitting logic, ignoring the CREATE DATABASE lines involved
    $queries = explode(';', $sql);
    
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 0");
    foreach ($queries as $query) {
        $query = trim($query);
        if (empty($query)) continue;
        if (stripos($query, 'CREATE DATABASE') !== false) continue;
        if (stripos($query, 'USE library_db') !== false) continue;
        if (stripos($query, 'DROP TABLE') !== false) continue; // We are fresh, no drops needed
        
        try {
            $pdo->exec($query);
            echo "Executed: " . substr(str_replace("\n", " ", $query), 0, 40) . "...\n";
        } catch (Exception $e) {
            echo "FAILED: " . substr($query, 0, 40) . "...\n";
            echo "Error: " . $e->getMessage() . "\n";
        }
    }
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 1");
    
    echo "SUCCESS: Database nuked and rebuilt.\n";

} catch (Exception $e) {
    echo "FATAL: " . $e->getMessage();
}
?>
