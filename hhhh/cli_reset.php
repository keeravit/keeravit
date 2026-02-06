<?php
// cli_reset.php
require_once 'db.php';
echo "Starting Database Reset...\n";

try {
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 0");
    echo "FK Checks Disabled.\n";
    
    // Explicitly drop tables individually to be sure
    try { $pdo->exec("DROP TABLE IF EXISTS borrow_records"); echo "Dropped borrow_records.\n"; } catch(Exception $e) { echo "Drop borrow_records failed: ".$e->getMessage()."\n"; }
    try { $pdo->exec("DROP TABLE IF EXISTS books"); echo "Dropped books.\n"; } catch(Exception $e) { echo "Drop books failed: ".$e->getMessage()."\n"; }
    try { $pdo->exec("DROP TABLE IF EXISTS users"); echo "Dropped users.\n"; } catch(Exception $e) { echo "Drop users failed: ".$e->getMessage()."\n"; }
    
    // Now run the create script
    $sql = file_get_contents('database.sql');
    $queries = explode(';', $sql);
    
    foreach ($queries as $query) {
        $query = trim($query);
        if (!empty($query) && stripos($query, 'DROP') === false) { // Skip drops to avoid double error
            try {
                $pdo->exec($query);
                echo "Executed query: " . substr($query, 0, 50) . "...\n";
            } catch (PDOException $e) {
                echo "Query FAILED: " . substr($query, 0, 50) . "...\n";
                echo "Error: " . $e->getMessage() . "\n";
            }
        }
    }
    
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 1");
    echo "SUCCESS: Database Reset Complete.\n";
} catch (Exception $e) {
    echo "FATAL ERROR: " . $e->getMessage();
}
?>
