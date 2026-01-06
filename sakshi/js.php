<?php
// Database connection settings
$servername = "localhost";
$username = "root";  // Change if you have a different username
$password = "";       // Change if you have set a password
$dbname = "registration_db"; // Ensure this database exists

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Retrieve form data
$name = $_POST['name'];
$program = $_POST['program'];
$batch_year = $_POST['batch_year'];
$email = $_POST['email'];
$mobile = $_POST['mobile'];
$address = $_POST['address'];

// Insert data into the database
$sql = "INSERT INTO students (name, program, batch_year, email, mobile, address) 
        VALUES ('$name', '$program', '$batch_year', '$email', '$mobile', '$address')";

if ($conn->query($sql) === TRUE) {
    echo "Registration successful!";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

// Close the database connection
$conn->close();
?>
