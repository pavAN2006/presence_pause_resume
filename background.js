// Background service worker for Presence Bot

// Profile configurations matching Python code
const PROFILES = {
  work: {
    name: 'Work Mode',
    pauseDelay: 2.0,
    resumeDelay: 1.0,
    confidenceThreshold: 0.7
  },
  movie: {
    name: 'Movie Mode',
    pauseDelay: 5.0,
    resumeDelay: 2.0,
    confidenceThreshold: 0.6
  },
  focus: {
    name: 'Deep Focus',
    pauseDelay: 1.0,
    resumeDelay: 0.5,
    confidenceThreshold: 0.8
  },
  casual: {
    name: 'Casual',
    pauseDelay: 4.0,
    resumeDelay: 2.5,
    confidenceThreshold: 0.6
  }
};

let detectorWindowId = null;
let isDetecting = false;

// Initialize default settings
chrome.runtime.onInstalled.addListener(async () => {
  await chrome.storage.local.set({
    enabled: false,
    notifications: true,
    profile: 'casual',
    pauseCount: 0,
    resumeCount: 0
  });
});

// Handle messages from popup and content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case 'START_DETECTION':
      startDetection();
      break;
      
    case 'STOP_DETECTION':
      stopDetection();
      break;
      
    case 'FACE_STATUS_CHANGED':
      handleFaceStatusChange(message.present, message.confidence);
      break;
      
    case 'PAUSE_MEDIA':
      pauseAllMedia();
      break;
      
    case 'RESUME_MEDIA':
      resumeAllMedia();
      break;
      
    case 'SETTINGS_CHANGED':
      handleSettingsChange(message.settings);
      break;
  }
  
  return true;
});

// Start face detection
async function startDetection() {
  if (isDetecting) return;
  
  isDetecting = true;
  
  // Create or focus detector window
  const url = chrome.runtime.getURL('detector.html');
  
  try {
    if (detectorWindowId) {
      // Try to focus existing window
      await chrome.windows.update(detectorWindowId, { focused: false });
    } else {
      // Create new minimized window for detection
      const window = await chrome.windows.create({
        url: url,
        type: 'popup',
        width: 400,
        height: 300,
        state: 'minimized'
      });
      detectorWindowId = window.id;
    }
  } catch (error) {
    console.error('Error creating detector window:', error);
    // Fallback: open as tab
    await chrome.tabs.create({ url: url, active: false });
  }
}

// Stop face detection
async function stopDetection() {
  isDetecting = false;
  
  if (detectorWindowId) {
    try {
      await chrome.windows.remove(detectorWindowId);
    } catch (error) {
      console.error('Error closing detector window:', error);
    }
    detectorWindowId = null;
  }
}

// Handle face detection status changes
let lastAction = null;
let absentStartTime = null;
let presentStartTime = null;

async function handleFaceStatusChange(present, confidence) {
  const settings = await chrome.storage.local.get(['enabled', 'profile', 'notifications']);
  
  if (!settings.enabled) return;
  
  const profile = PROFILES[settings.profile || 'casual'];
  const now = Date.now();
  
  if (present) {
    // User is present
    if (lastAction === 'paused') {
      if (!presentStartTime) {
        presentStartTime = now;
      }
      
      const presentDuration = (now - presentStartTime) / 1000;
      
      if (presentDuration >= profile.resumeDelay) {
        // Resume media
        await resumeAllMedia();
        lastAction = 'playing';
        presentStartTime = null;
        absentStartTime = null;
        
        // Update stats
        const stats = await chrome.storage.local.get(['resumeCount']);
        await chrome.storage.local.set({ 
          resumeCount: (stats.resumeCount || 0) + 1 
        });
        
        // Send stats update to popup
        chrome.runtime.sendMessage({
          type: 'STATS_UPDATE',
          resumeCount: (stats.resumeCount || 0) + 1
        });
        
        if (settings.notifications) {
          showNotification('Welcome back!', 'Media resumed');
        }
      }
    } else {
      absentStartTime = null;
      presentStartTime = null;
    }
  } else {
    // User is absent
    if (!absentStartTime) {
      absentStartTime = now;
    }
    
    const absentDuration = (now - absentStartTime) / 1000;
    
    if (absentDuration >= profile.pauseDelay && lastAction !== 'paused') {
      // Pause media
      await pauseAllMedia();
      lastAction = 'paused';
      absentStartTime = null;
      presentStartTime = null;
      
      // Update stats
      const stats = await chrome.storage.local.get(['pauseCount']);
      await chrome.storage.local.set({ 
        pauseCount: (stats.pauseCount || 0) + 1 
      });
      
      // Send stats update to popup
      chrome.runtime.sendMessage({
        type: 'STATS_UPDATE',
        pauseCount: (stats.pauseCount || 0) + 1
      });
      
      if (settings.notifications) {
        showNotification('You\'re away', 'Media paused');
      }
    }
  }
}

// Pause all media in all tabs
async function pauseAllMedia() {
  const tabs = await chrome.tabs.query({});
  
  for (const tab of tabs) {
    try {
      await chrome.tabs.sendMessage(tab.id, { type: 'PAUSE_MEDIA' });
    } catch (error) {
      // Tab might not have content script
    }
  }
}

// Resume all media in all tabs
async function resumeAllMedia() {
  const tabs = await chrome.tabs.query({});
  
  for (const tab of tabs) {
    try {
      await chrome.tabs.sendMessage(tab.id, { type: 'RESUME_MEDIA' });
    } catch (error) {
      // Tab might not have content script
    }
  }
}

// Show notification
async function showNotification(title, message) {
  try {
    await chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: title,
      message: message,
      priority: 1
    });
  } catch (error) {
    console.error('Notification error:', error);
  }
}

// Handle settings changes
function handleSettingsChange(settings) {
  if (settings.enabled === false && isDetecting) {
    stopDetection();
  } else if (settings.enabled === true && !isDetecting) {
    startDetection();
  }
}

// Listen for window close events
chrome.windows.onRemoved.addListener((windowId) => {
  if (windowId === detectorWindowId) {
    detectorWindowId = null;
    isDetecting = false;
  }
});
