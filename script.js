const canvas = document.getElementById('myCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const colorPicker = document.getElementById('colorPicker');

let drawing = false;
let currentColor = colorPicker ? colorPicker.value : '#000000';

function startDraw(event) {
  if (!ctx) return;
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(event.offsetX, event.offsetY);
}

function draw(event) {
  if (!drawing || !ctx) return;
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.strokeStyle = currentColor;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function stopDraw() {
  drawing = false;
}

// Add event listeners only if canvas exists
if (canvas && ctx) {
  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDraw);
  canvas.addEventListener('mouseleave', stopDraw);
  
  // Add touch support for mobile devices
  canvas.addEventListener('touchstart', function(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const offsetX = touch.clientX - rect.left;
    const offsetY = touch.clientY - rect.top;
    startDraw({ offsetX, offsetY });
  });
  
  canvas.addEventListener('touchmove', function(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const offsetX = touch.clientX - rect.left;
    const offsetY = touch.clientY - rect.top;
    draw({ offsetX, offsetY });
  });
  
  canvas.addEventListener('touchend', function(e) {
    e.preventDefault();
    stopDraw();
  });
}

// Add event listener for color picker if it exists
if (colorPicker) {
  colorPicker.addEventListener('change', e => {
    currentColor = e.target.value;
  });
}

function clearCanvas() {
  if (!ctx || !canvas) {
    alert('Canvas not available');
    return;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function uploadDrawing() {
  if (!canvas) {
    alert('Canvas not available');
    return;
  }
  
  canvas.toBlob(blob => {
    if (!blob) {
      alert('Failed to create image from canvas');
      return;
    }
    
    const formData = new FormData();
    formData.append('image', blob, 'drawing.png');
    
    fetch('upload.php', { method: 'POST', body: formData })
      .then(res => res.text())
      .then(text => {
        alert(text);
        // Optionally refresh the page or update UI to show the new drawing
        if (text.includes('successfully')) {
          console.log('Upload successful, latest drawing updated');
        }
      })
      .catch(error => {
        console.error('Upload error:', error);
        alert('Upload failed: ' + error.message);
      });
  }, 'image/png');
}
