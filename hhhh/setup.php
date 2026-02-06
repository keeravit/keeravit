<?php
// setup.php - Utility to reset database
require_once 'db.php';

echo "<h1>Database Setup Tool</h1>";

if (isset($_POST['reset'])) {
    try {
        $sql = file_get_contents('database.sql');
        
        // Split SQL into individual queries
        $queries = explode(';', $sql);
        
        $pdo->exec("SET FOREIGN_KEY_CHECKS = 0");
        
        foreach ($queries as $query) {
            $query = trim($query);
            if (!empty($query)) {
                $pdo->exec($query);
            }
        }
        $pdo->exec("SET FOREIGN_KEY_CHECKS = 1");
        echo "<div style='color:green; border:1px solid green; padding:10px;'>
                <b>Success!</b> Database has been reset.<br>
                Tables created: users, books, borrow_records.<br>
                Mock data inserted.<br>
                <a href='index.php'>Go to Home Page</a>
              </div>";
    } catch (Exception $e) {
        echo "<div style='color:red; border:1px solid red; padding:10px;'>
                <b>Error:</b> " . $e->getMessage() . "
              </div>";
    }
}
?>

<p>This script will <b>ERASE</b> the existing 'library_db' tables and recreate them with the correct structure.</p>
<p>Use this if you are seeing "Column not found" errors.</p>

<form method="POST">
    <button type="submit" name="reset" style="background:red; color:white; padding:10px 20px; font-size:16px; border:none; cursor:pointer;">
        RESET DATABASE NOW
    </button>
</form>
