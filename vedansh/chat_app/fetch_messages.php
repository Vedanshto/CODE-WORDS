<?php
include 'db.php';

$result = $conn->query("SELECT sender, message, timestamp FROM messages ORDER BY timestamp ASC");

$messages = [];
while ($row = $result->fetch_assoc()) {
    $messages[] = $row;
}

echo json_encode($messages);
?>
