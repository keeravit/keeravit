<?php
/**
 * คำสั่งสร้างฐานข้อมูล (SQL Schema) และข้อมูลตัวอย่าง
 * หัวข้อ: การพัฒนาระบบการยืมคืนหนังสือบนอุปกรณ์เคลื่อนที่
 * 
 * 1. ตารางสมาชิก (users)
 * 2. ตารางหนังสือ (books)
 * 3. ตารางการทำรายการ (transactions)
 */

// --- 1. สร้างตารางสมาชิก ---
$sql_users = "CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('USER', 'ADMIN') DEFAULT 'USER'
);";

// --- 2. สร้างตารางหนังสือ ---
$sql_books = "CREATE TABLE IF NOT EXISTS books (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(100),
    category VARCHAR(100),
    status ENUM('AVAILABLE', 'BORROWED') DEFAULT 'AVAILABLE',
    coverImage TEXT
);";

// --- 3. สร้างตารางการยืม-คืน ---
$sql_transactions = "CREATE TABLE IF NOT EXISTS transactions (
    id VARCHAR(50) PRIMARY KEY,
    userId VARCHAR(50),
    bookId VARCHAR(50),
    borrowDate DATETIME,
    returnDate DATETIME NULL,
    status ENUM('BORROWED', 'RETURNED') DEFAULT 'BORROWED',
    FOREIGN KEY (userId) REFERENCES users(id),
    FOREIGN KEY (bookId) REFERENCES books(id)
);";

// --- ข้อมูลตัวอย่าง (Sample Data) ---
$sample_data = [
    "users" => [
        ['1', 'ผู้ดูแลระบบ', 'admin', '123', 'ADMIN'],
        ['2', 'สมชาย รักเรียน', 'user1', '123', 'USER'],
        ['3', 'วิภา สายสวย', 'user2', '123', 'USER']
    ],
    "books" => [
        ['101', 'React สำหรับมือใหม่', 'Facebook Team', 'Technology', 'AVAILABLE', 'https://picsum.photos/seed/react/200/300'],
        ['102', 'การออกแบบ UX/UI', 'Don Norman', 'Design', 'AVAILABLE', 'https://picsum.photos/seed/design/200/300'],
        ['103', 'Mastering TypeScript', 'John Smith', 'Technology', 'AVAILABLE', 'https://picsum.photos/seed/ts/200/300']
    ]
];

echo "Database structure and sample data ready.";
?>