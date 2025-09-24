<?php
include 'database.php';

header('Content-Type: application/json');

if ($_POST) {
    $temperature = floatval($_POST['temperature']);
    $humidity = floatval($_POST['humidity']);
    $soil_moisture = intval($_POST['soil_moisture']);
    $light_intensity = intval($_POST['light_intensity']);
    
    try {
        $stmt = $pdo->prepare("INSERT INTO sensor_data (temperature, humidity, soil_moisture, light_intensity) VALUES (?, ?, ?, ?)");
        $stmt->execute([$temperature, $humidity, $soil_moisture, $light_intensity]);
        
        echo json_encode(['status' => 'success', 'message' => 'Data saved successfully']);
    } catch(PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'No data received']);
}
?>
