<?php
// Enable output buffering
ob_start();

// Database connection
$conn = new mysqli("localhost", "root", "", "user_auth");

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get data from POST request
$username = $_POST['username'];
$password = $_POST['password'];

// Check if user exists
$sql = "SELECT * FROM users WHERE username = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc(); 
    // Verify hashed password
    if (password_verify($password, $user['password'])) {
        // Start session and set user data
        session_start();
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        
        // Redirect to dashboard
        header("Location: home.html");
        exit(); // Stop execution after redirection
    } else {
        echo "<h1>Login Failed</h1>";
        echo "<p>Invalid username or password.</p>";
        echo '<a href="index.html">Try Again</a>';
    }
} else {
    echo "<h1>Login Failed</h1>";
    echo "<p>User not found.</p>";
    echo '<a href="index.html">Try Again</a>';
    echo 'background-color : black';
}

$stmt->close();
$conn->close();

// End output buffering
ob_end_flush();
?>
