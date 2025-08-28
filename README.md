# AquaCanvas

A web-based drawing application with an aquarium-themed display.

## Features

- **Drawing Canvas**: Interactive HTML5 canvas for creating artwork
- **Color Selection**: Multiple color options including an eraser
- **Touch Support**: Works on mobile devices with touch input
- **File Upload**: Upload drawings to the server
- **Animated Display**: View uploaded drawings with a bouncing animation over an aquarium background
- **Error Handling**: Graceful handling of missing images and server errors

## Files

- `upload.html` - Drawing interface with canvas and controls
- `index.html` - Display interface showing the latest drawing with animation
- `script.js` - JavaScript for canvas drawing functionality
- `upload.php` - Server-side script for handling file uploads
- `aquarium.png` - Background image for the display

## Setup

1. Ensure you have a web server with PHP support
2. Place all files in your web root directory
3. Make sure the `uploads/` directory is writable by the web server
4. Access `upload.html` to create drawings
5. Access `index.html` to view the animated display

## Security Features

- File type validation (only images allowed)
- File size limits (max 5MB)
- Unique filename generation to prevent conflicts
- Directory existence checks

## Browser Support

- Modern browsers with HTML5 canvas support
- Touch-enabled devices for mobile drawing