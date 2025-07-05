const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');

let drawing = false;
let currentColor = colorPicker ? colorPicker.value : '#000000';

function startDraw(event) {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(event.offsetX, event.offsetY);
}

function draw(event) {
  if (!drawing) return;
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.strokeStyle = currentColor;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function stopDraw() {
  drawing = false;
}

if (canvas) {
  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDraw);
  canvas.addEventListener('mouseleave', stopDraw);
}

if (colorPicker) {
  colorPicker.addEventListener('change', e => {
    currentColor = e.target.value;
  });
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function uploadDrawing() {
  canvas.toBlob(blob => {
    const formData = new FormData();
    formData.append('image', blob, 'drawing.png');
    fetch('upload.php', { method: 'POST', body: formData })
      .then(res => res.text())
      .then(text => alert(text))
      .catch(() => alert('Upload failed'));
  });
}
