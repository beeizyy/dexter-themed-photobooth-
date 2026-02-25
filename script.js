const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const button = document.getElementById("capture");
const shutter = document.getElementById("shutter");


navigator.mediaDevices.getUserMedia({ video: true })
  .then(function(stream) {
    video.srcObject = stream;
  })
  .catch(function(error) {
    alert("Cannot access the camera!");
  });

const overlay = document.querySelector(".overlay");

button.addEventListener("click", function() {

    
shutter.style.transform = "translate(-50%, -50%) scale(1)";
setTimeout(() => {
  shutter.style.transform = "translate(-50%, -50%) scale(0)";
}, 250);

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");

  
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  
  ctx.drawImage(overlay, 0, 0, canvas.width, canvas.height);

  const image = canvas.toDataURL("image/png");

  const link = document.createElement("a");
  link.href = image;
  link.download = "photo.png";
  link.click();
});