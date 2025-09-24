<?php
$servername = "localhost";
$username = "root";           
$password = "";               
$dbname = "plant_monitoring";

try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    
    $pdo->exec("SET time_zone = '+06:00'");  
    
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>
