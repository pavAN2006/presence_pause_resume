// Face detection using TensorFlow.js and face-api.js
// This runs in the detector.html page

let video, canvas, ctx;
let faceDetectionModel;
let isDetecting = false;
let confidenceHistory = [];
let lastFacePresent = false;
let frameCount = 0;
let lastFpsUpdate = Date.now();
let currentFps = 0;

const CONFIDENCE_WINDOW = 10;
const CHECK_INTERVAL = 200; // 5 Hz like the Python version

// Load face-api.js from CDN
const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.12/dist/face-api.min.js';
script.onload = initialize;
script.onerror = () => showError('Failed to load face detection library');
document.head.appendChild(script);

async function initialize() {
  try {
    video = document.getElementById('video');
    canvas = document.getElementById('overlay');
    ctx = canvas.getContext('2d');
    
    // Request camera access
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { 
        width: 640, 
        height: 480,
        facingMode: 'user'
      }
    });
    
    video.srcObject = stream;
    
    // Wait for video to be ready
    await new Promise((resolve) => {
      video.onloadedmetadata = () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        resolve();
      };
    });
    
    // Load face detection model
    updateLoadingText('Loading face detection models...');
    
    const modelPath = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.12/model/';
    await faceapi.nets.tinyFaceDetector.loadFromUri(modelPath);
    
    updateLoadingText('Models loaded successfully!');
    
    // Hide loading, show content
    document.getElementById('loading').style.display = 'none';
    document.getElementById('content').style.display = 'block';
    
    // Start detection
    isDetecting = true;
    detectFaces();
    
  } catch (error) {
    console.error('Initialization error:', error);
    showError(`Camera access error: ${error.message}. Please allow camera access and reload.`);
  }
}

async function detectFaces() {
  if (!isDetecting) return;
  
  const startTime = Date.now();
  
  try {
    // Detect faces using TinyFaceDetector (faster, optimized for real-time)
    const detections = await faceapi.detectAllFaces(
      video, 
      new faceapi.TinyFaceDetectorOptions({
        inputSize: 416,
        scoreThreshold: 0.5
      })
    );
    
    // Calculate confidence based on detection
    let confidence = 0;
    
    if (detections.length > 0) {
      // Use the largest face (closest to camera)
      const largestFace = detections.reduce((max, det) => 
        det.box.area > max.box.area ? det : max
      );
      
      const box = largestFace.box;
      const score = largestFace.score;
      
      // Calculate confidence factors
      const videoArea = video.videoWidth * video.videoHeight;
      const faceArea = box.width * box.height;
      const sizeScore = Math.min(faceArea / (videoArea * 0.3), 1.0);
      
      // Center score
      const centerX = box.x + box.width / 2;
      const centerY = box.y + box.height / 2;
      const videoCenterX = video.videoWidth / 2;
      const videoCenterY = video.videoHeight / 2;
      const centerDist = Math.sqrt(
        Math.pow(centerX - videoCenterX, 2) + 
        Math.pow(centerY - videoCenterY, 2)
      );
      const maxDist = Math.sqrt(
        Math.pow(videoCenterX, 2) + 
        Math.pow(videoCenterY, 2)
      );
      const centerScore = 1.0 - (centerDist / maxDist);
      
      // Combined confidence
      confidence = sizeScore * 0.4 + centerScore * 0.3 + score * 0.3;
      
      // Draw rectangle
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = confidence > 0.6 ? '#10b981' : '#f59e0b';
      ctx.lineWidth = 3;
      ctx.strokeRect(box.x, box.y, box.width, box.height);
      
      // Draw confidence
      ctx.fillStyle = 'white';
      ctx.font = '16px sans-serif';
      ctx.fillText(
        `${(confidence * 100).toFixed(0)}%`, 
        box.x, 
        box.y - 5
      );
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    
    // Update confidence history
    confidenceHistory.push(confidence);
    if (confidenceHistory.length > CONFIDENCE_WINDOW) {
      confidenceHistory.shift();
    }
    
    // Calculate average confidence
    const avgConfidence = confidenceHistory.reduce((a, b) => a + b, 0) / confidenceHistory.length;
    
    // Get current profile settings
    const settings = await chrome.storage.local.get(['profile']);
    const profileThreshold = getProfileThreshold(settings.profile || 'casual');
    
    // Determine if face is present
    const facePresent = avgConfidence >= profileThreshold;
    
    // Update UI
    updateUI(facePresent, avgConfidence, detections.length);
    
    // Notify background if status changed
    if (facePresent !== lastFacePresent) {
      chrome.runtime.sendMessage({
        type: 'FACE_STATUS_CHANGED',
        present: facePresent,
        confidence: avgConfidence
      });
      lastFacePresent = facePresent;
    }
    
    // Update FPS
    frameCount++;
    const now = Date.now();
    if (now - lastFpsUpdate >= 1000) {
      currentFps = Math.round(frameCount * 1000 / (now - lastFpsUpdate));
      frameCount = 0;
      lastFpsUpdate = now;
    }
    
  } catch (error) {
    console.error('Detection error:', error);
  }
  
  // Schedule next detection
  const elapsed = Date.now() - startTime;
  const delay = Math.max(0, CHECK_INTERVAL - elapsed);
  setTimeout(detectFaces, delay);
}

function getProfileThreshold(profile) {
  const thresholds = {
    work: 0.7,
    movie: 0.6,
    focus: 0.8,
    casual: 0.6
  };
  return thresholds[profile] || 0.6;
}

function updateUI(facePresent, confidence, faceCount) {
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const faceCountEl = document.getElementById('faceCount');
  const confidenceEl = document.getElementById('confidence');
  const fpsEl = document.getElementById('fps');
  
  if (facePresent) {
    statusDot.className = 'status-dot present';
    statusText.textContent = 'Face Detected - Present';
  } else {
    statusDot.className = 'status-dot absent';
    statusText.textContent = 'No Face - Absent';
  }
  
  faceCountEl.textContent = faceCount;
  confidenceEl.textContent = confidence.toFixed(2);
  fpsEl.textContent = currentFps;
}

function updateLoadingText(text) {
  const loading = document.getElementById('loading');
  if (loading) {
    loading.querySelector('p').textContent = text;
  }
}

function showError(message) {
  document.getElementById('loading').style.display = 'none';
  const errorDiv = document.getElementById('error');
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  isDetecting = false;
  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
  }
});
