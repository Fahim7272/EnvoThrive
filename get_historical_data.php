<?php
include 'database.php';

header('Content-Type: application/json');

$timeRange = isset($_GET['hours']) ? $_GET['hours'] : 24;

try {
    if ($timeRange === 'all') {
        // Get all data from the database
        $stmt = $pdo->query("SELECT * FROM sensor_data ORDER BY timestamp ASC");
    } else {
        // Get data for specified hours
        $hours = intval($timeRange);
        $stmt = $pdo->prepare("SELECT * FROM sensor_data WHERE timestamp >= DATE_SUB(NOW(), INTERVAL ? HOUR) ORDER BY timestamp ASC");
        $stmt->execute([$hours]);
    }
    
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Add metadata about the data
    $response = [
        'data' => $data,
        'count' => count($data),
        'timeRange' => $timeRange,
        'firstRecord' => count($data) > 0 ? $data[0]['timestamp'] : null,
        'lastRecord' => count($data) > 0 ? $data[count($data)-1]['timestamp'] : null
    ];
    
    echo json_encode($response);
    
} catch(PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>
