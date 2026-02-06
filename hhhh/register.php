<?php
// register.php - 2.2.4
require_once 'db.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    $full_name = trim($_POST['full_name']);
    $role = 'user'; // Default role

    // Check if username exists
    $stmt = $pdo->prepare("SELECT user_id FROM users WHERE username = ?");
    $stmt->execute([$username]);
    if ($stmt->rowCount() > 0) {
        $_SESSION['error'] = "Username already exists";
    } else {
        $hashed_password = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO users (username, password, full_name, role) VALUES (?, ?, ?, ?)");
        if ($stmt->execute([$username, $hashed_password, $full_name, $role])) {
            $_SESSION['success'] = "Registration successful! Please login.";
            header("Location: login.php");
            exit;
        } else {
            $_SESSION['error'] = "Something went wrong. Please try again.";
        }
    }
}
?>
<?php require 'header.php'; ?>

<div class="mt-8">
    <h2 class="text-2xl font-bold mb-6 text-center text-green-700">Create Account</h2>
    
    <form method="POST" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Username</label>
            <input type="text" name="username" required
                class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
        </div>
        
        <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
            <input type="text" name="full_name" required
                class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
        </div>
        
        <div class="mb-6">
            <label class="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input type="password" name="password" required
                class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
        </div>
        
        <button type="submit" 
            class="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300">
            Register
        </button>
    </form>
    
    <div class="mt-6 text-center">
        <p class="text-gray-600">Already available?</p>
        <a href="login.php" class="text-blue-600 font-bold hover:underline">Login here</a>
    </div>
</div>

<?php require 'footer.php'; ?>
