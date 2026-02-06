<?php
require_once 'db.php';
session_start();

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit;
}
?>
<?php require 'header.php'; ?>

<div class="mb-4">
    <h2 class="text-xl font-bold mb-4 text-blue-800">Admin Dashboard</h2>

    <div class="grid grid-cols-2 gap-4">
        <a href="admin_add_book.php" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition">
            <div class="bg-blue-100 p-3 rounded-full mb-2 text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
            </div>
            <span class="font-bold text-gray-700">Add Book</span>
        </a>

        <a href="admin_users.php" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition">
            <div class="bg-green-100 p-3 rounded-full mb-2 text-green-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
            <span class="font-bold text-gray-700">Users</span>
        </a>

        <a href="admin_borrowed.php" class="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition col-span-2">
            <div class="bg-yellow-100 p-3 rounded-full mb-2 text-yellow-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
            </div>
            <span class="font-bold text-gray-700">Borrowed Books List</span>
        </a>
    </div>

    <!-- Quick Stats or Recent Activity could go here -->
    <div class="mt-8">
        <h3 class="font-bold text-gray-700 mb-2">Quick Actions</h3>
        <a href="index.php" class="block bg-gray-100 p-3 rounded text-center text-gray-600 hover:bg-gray-200">View Public Book List</a>
    </div>
</div>

<?php require 'footer.php'; ?>
