// Popup script for Presence Bot extension

let videoStream = null;

// Load settings from storage
async function loadSettings() {
  const settings = await chrome.storage.local.get([
    'enabled',
    'notifications',
    'profile',
    'pauseCount',
    'resumeCount'
  ]);
  
  document.getElementById('enableToggle').checked = settings.enabled || false;
  document.getElementById('notificationToggle').checked = settings.notifications || false;
  document.getElementById('profileSelect').value = settings.profile || 'casual';
  document.getElementById('pauseCount').textContent = settings.pauseCount || 0;
  document.getElementById('resumeCount').textContent = settings.resumeCount || 0;
  
  updateStatusIndicator(settings.enabled);
}

// Update status indicator
function updateStatusIndicator(enabled) {
  const dot = document.getElementById('statusDot');
  const text = document.getElementById('statusText');
  
  if (enabled) {
    dot.className = 'status-dot active';
    text.textContent = 'Active - Monitoring presence';
  } else {
    dot.className = 'status-dot inactive';
    text.textContent = 'Inactive';
  }
}

// Save setting to storage
async function saveSetting(key, value) {
  await chrome.storage.local.set({ [key]: value });
  
  // Notify background script of changes
  chrome.runtime.sendMessage({
    type: 'SETTINGS_CHANGED',
    settings: { [key]: value }
  });
}

// Event listeners
document.getElementById('enableToggle').addEventListener('change', (e) => {
  const enabled = e.target.checked;
  saveSetting('enabled', enabled);
  updateStatusIndicator(enabled);
  
  if (enabled) {
    chrome.runtime.sendMessage({ type: 'START_DETECTION' });
  } else {
    chrome.runtime.sendMessage({ type: 'STOP_DETECTION' });
  }
});

document.getElementById('notificationToggle').addEventListener('change', (e) => {
  saveSetting('notifications', e.target.checked);
});

document.getElementById('profileSelect').addEventListener('change', (e) => {
  saveSetting('profile', e.target.value);
});

document.getElementById('resetStats').addEventListener('click', async () => {
  await chrome.storage.local.set({ pauseCount: 0, resumeCount: 0 });
  document.getElementById('pauseCount').textContent = '0';
  document.getElementById('resumeCount').textContent = '0';
});

document.getElementById('testCamera').addEventListener('click', async () => {
  const preview = document.getElementById('cameraPreview');
  const button = document.getElementById('testCamera');
  
  try {
    if (videoStream) {
      // Stop camera
      videoStream.getTracks().forEach(track => track.stop());
      videoStream = null;
      preview.classList.remove('active');
      button.textContent = 'Test Camera Access';
    } else {
      // Start camera
      videoStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      preview.srcObject = videoStream;
      preview.classList.add('active');
      button.textContent = 'Stop Camera Preview';
    }
  } catch (error) {
    alert('Camera access denied. Please allow camera access in browser settings.');
    console.error('Camera error:', error);
  }
});

// Listen for stats updates from background
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'STATS_UPDATE') {
    document.getElementById('pauseCount').textContent = message.pauseCount || 0;
    document.getElementById('resumeCount').textContent = message.resumeCount || 0;
  }
});

// Cleanup on popup close
window.addEventListener('unload', () => {
  if (videoStream) {
    videoStream.getTracks().forEach(track => track.stop());
  }
});

// Initialize
loadSettings();
