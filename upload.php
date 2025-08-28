<?php
// Check if we have a POST request
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Check if uploads directory exists, create if not
    $uploadDir = "uploads/";
    if (!is_dir($uploadDir)) {
        if (!mkdir($uploadDir, 0755, true)) {
            echo "Error: Could not create upload directory.";
            exit;
        }
    }
    
    // Get the uploaded file
    $file = $_FILES['image'];
    
    // Validate file upload
    if (empty($file) || $file["error"] !== UPLOAD_ERR_OK) {
        echo "Error: No image received or upload failed.";
        exit;
    }
    
    // Validate file type
    $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    $fileType = $file['type'];
    if (!in_array($fileType, $allowedTypes)) {
        echo "Error: Only image files (JPEG, PNG, GIF, WebP) are allowed.";
        exit;
    }
    
    // Validate file size (max 5MB)
    $maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if ($file['size'] > $maxSize) {
        echo "Error: File size must be less than 5MB.";
        exit;
    }
    
    // Generate unique filename to prevent conflicts
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = uniqid() . '.' . $extension;
    $destination = $uploadDir . $filename;
    
    // Move uploaded file
    if (move_uploaded_file($file["tmp_name"], $destination)) {
        // Update latest_drawing.png as a copy of the uploaded file
        if (copy($destination, 'latest_drawing.png')) {
            // Update latest_drawing.txt with the new filename
            file_put_contents('latest_drawing.txt', $filename);
            echo "File uploaded successfully: " . $filename . " (Set as latest drawing)";
        } else {
            echo "File uploaded successfully: " . $filename . " (Warning: Could not update latest drawing)";
        }
    } else {
        echo 'Error uploading file.';
    }
}
?>
