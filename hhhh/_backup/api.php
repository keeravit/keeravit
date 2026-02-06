<?php
/**
 * 2.2.2 การเชื่อมต่อข้อมูลผ่าน API สำหรับ App
 */
header('Content-Type: application/json');
include 'connect.php';

$action = $_GET['action'] ?? '';

switch($action) {
    case 'getBooks':
        $result = $conn->query("SELECT * FROM books");
        echo json_encode($result->fetch_all(MYSQLI_ASSOC));
        break;
        
    case 'getUsers':
        $result = $conn->query("SELECT id, name, username, role FROM users");
        echo json_encode($result->fetch_all(MYSQLI_ASSOC));
        break;

    default:
        echo json_encode(["status" => "online", "message" => "Library API is running"]);
        break;
}
?>