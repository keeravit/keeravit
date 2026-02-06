<?php
/**
 * 2.2.2 เชื่อมต่อฐานข้อมูลและตารางข้อมูล
 */
$host = "localhost";
$username = "root";
$password = "";
$dbname = "library_db";

// 1. เชื่อมต่อแบบไม่ระบุ DB ก่อนเพื่อตรวจสอบ
$conn = new mysqli($host, $username, $password);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// 2. สร้าง Database ถ้าไม่มี
$conn->query("CREATE DATABASE IF NOT EXISTS $dbname CHARACTER SET utf8 COLLATE utf8_general_ci");

// 3. เชื่อมต่อเข้า Database จริง
$conn->select_db($dbname);
$conn->set_charset("utf8");

// พร้อมใช้งาน
?>