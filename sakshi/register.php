<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Registration Form</title>
</head>
<body>
    <h2>Student Registration Form</h2>
    <form action="register.php" method="POST">
        <label for="name">Name:</label>
        <input type="text" name="name" required><br><br>

        <label for="program">Program:</label>
        <input type="text" name="program" required><br><br>

        <label for="batch_year">Batch Year:</label>
        <input type="number" name="batch_year" required><br><br>

        <label for="email">Email ID:</label>
        <input type="email" name="email" required><br><br>

        <label for="mobile">Mobile No:</label>
        <input type="text" name="mobile" required pattern="[0-9]{10}" title="Enter a 10-digit phone number"><br><br>

        <label for="address">Address:</label><br>
        <textarea name="address" rows="4" cols="30" required></textarea><br><br>

        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
    </form>
</body>
</html>
