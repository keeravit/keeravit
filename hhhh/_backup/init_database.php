<?php
/**
 * ไฟล์สำหรับสร้างตารางข้อมูลและบันทึกข้อมูลตัวอย่าง
 * ตรงตามข้อ 2.1.3 (ไม่น้อยกว่า 3 ตาราง) และ 2.1.4 (ไม่น้อยกว่า 3 รายการต่อตาราง)
 */
include 'connect.php';

// 1. ตารางสมาชิก (Users)
$sql1 = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('USER', 'ADMIN') DEFAULT 'USER'
) ENGINE=InnoDB DEFAULT CHARSET=utf8;";

// 2. ตารางหนังสือ (Books)
$sql2 = "CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(100),
    category VARCHAR(100),
    status ENUM('AVAILABLE', 'BORROWED') DEFAULT 'AVAILABLE',
    cover_image TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8;";

// 3. ตารางการยืม-คืน (Transactions)
$sql3 = "CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    book_id INT,
    borrow_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    return_date DATETIME NULL,
    status ENUM('BORROWED', 'RETURNED') DEFAULT 'BORROWED',
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (book_id) REFERENCES books(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;";

if ($conn->query($sql1) && $conn->query($sql2) && $conn->query($sql3)) {
    echo "<h1>สร้างตารางข้อมูลสำเร็จ!</h1>";
}

// 4. เพิ่มข้อมูลตัวอย่าง (2.1.4 เพิ่มอย่างน้อย 3 รายการ)
// เพิ่มสมาชิก
$conn->query("INSERT IGNORE INTO users (name, username, password, role) VALUES 
('ผู้ดูแลระบบ', 'admin', '123', 'ADMIN'),
('สมชาย รักเรียน', 'user1', '123', 'USER'),
('วิภา สายสวย', 'user2', '123', 'USER')");

// เพิ่มหนังสือ
$conn->query("INSERT IGNORE INTO books (title, author, category, status) VALUES 
('React สำหรับมือใหม่', 'Facebook Team', 'Technology', 'AVAILABLE'),
('การออกแบบ UX/UI', 'Don Norman', 'Design', 'AVAILABLE'),
('Mastering TypeScript', 'John Smith', 'Technology', 'AVAILABLE')");

// เพิ่มรายการยืม (เพื่อให้ตาราง Transaction มีข้อมูล)
$conn->query("INSERT IGNORE INTO transactions (user_id, book_id, status) VALUES 
(2, 1, 'BORROWED')");

echo "<p>บันทึกข้อมูลตัวอย่างเรียบร้อยแล้ว (PHP & MySQL Ready)</p>";
?>