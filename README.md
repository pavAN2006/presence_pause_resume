# Presence Bot - Smart Media Control Extension

A browser extension that automatically pauses and resumes media (YouTube, Netflix, Spotify, etc.) when you leave or return to your computer using webcam-based face detection.

## Features

- 🎥 **Real-time Face Detection** - Uses TensorFlow.js for accurate presence detection
- ⏸️ **Smart Pause/Resume** - Automatically controls media playback based on your presence
- 🎯 **Multiple Profiles** - Choose from Work, Movie, Focus, or Casual modes with different sensitivity
- 📊 **Session Statistics** - Track how many times media was paused/resumed
- 🔔 **Notifications** - Optional desktop notifications when media is paused/resumed
- 🌐 **Multi-Site Support** - Works with YouTube, Netflix, Twitch, Spotify, and generic HTML5 media

## Supported Sites

- YouTube (youtube.com)
- YouTube Music (music.youtube.com)
- Netflix (netflix.com)
- Twitch (twitch.tv)
- Spotify Web Player (open.spotify.com)
- Any site with HTML5 video/audio elements

## Installation

### Chrome/Edge/Brave

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the extension folder

### Firefox

1. Download or clone this repository
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from the extension folder

## Usage

### First Time Setup

1. Click the extension icon in your browser toolbar
2. Click "Test Camera Access" to grant camera permissions
3. Toggle "Enable Detection" to ON
4. The extension will open a detector window (you can minimize it)

### Configuration

**Detection Profiles:**
- **Work Mode** - Quick response (2s pause delay, 1s resume delay)
- **Movie Mode** - Relaxed (5s pause delay, 2s resume delay)
- **Deep Focus** - Instant response (1s pause delay, 0.5s resume delay)
- **Casual** - Balanced (4s pause delay, 2.5s resume delay) [Default]

**Settings:**
- Enable/Disable detection
- Toggle notifications on/off
- View pause/resume statistics
- Reset statistics

### How It Works

1. The extension opens a hidden detector window that accesses your webcam
2. Face detection runs continuously using TensorFlow.js
3. When no face is detected for the configured delay period, media is paused
4. When a face is detected again for the configured delay, media resumes
5. Confidence scoring ensures stable detection (reduces false triggers)

## Privacy & Security

- ✅ All processing happens **locally** in your browser
- ✅ No images or video are ever uploaded or stored
- ✅ No external servers or APIs are contacted
- ✅ Camera access is only used while detection is enabled
- ✅ You can disable detection anytime from the popup

## Profiles Explained

| Profile | Pause Delay | Resume Delay | Confidence | Best For |
|---------|-------------|--------------|------------|----------|
| Work | 2.0s | 1.0s | 70% | Quick meetings, frequent breaks |
| Movie | 5.0s | 2.0s | 60% | Watching movies, relaxed viewing |
| Focus | 1.0s | 0.5s | 80% | Instant pause, security-focused |
| Casual | 4.0s | 2.5s | 60% | General browsing, balanced |

## Troubleshooting

### Camera not working
- Ensure you've granted camera permissions to the extension
- Check if another application is using the camera
- Try clicking "Test Camera Access" in the popup

### Media not pausing/resuming
- Make sure "Enable Detection" is toggled ON
- Verify the detector window is open (check Windows taskbar)
- Try refreshing the media page
- Check browser console for any errors

### Detection too sensitive/not sensitive enough
- Switch to a different profile (e.g., Focus for more sensitivity)
- Ensure good lighting conditions
- Position yourself clearly in front of the camera

### Detector window closes automatically
- This is expected when you disable detection
- Re-enable detection to restart the detector

## Technical Details

**Face Detection:**
- Uses `face-api.js` with TinyFaceDetector model
- Runs at ~5 FPS (200ms intervals)
- Confidence scoring based on face size, position, and stability

**Architecture:**
- `manifest.json` - Extension configuration
- `background.js` - Service worker managing state and coordination
- `popup.html/js` - User interface and settings
- `content.js` - Injected into media sites to control playback
- `detector.html/js` - Face detection using webcam

## Development

Based on the Python presence detection script with the following enhancements:
- Web-based implementation using TensorFlow.js
- Cross-platform browser compatibility
- Modern Material Design UI
- Enhanced statistics tracking

## License

MIT License - Feel free to use and modify!

## Credits

- Face detection powered by [face-api.js](https://github.com/vladmandic/face-api)
- Inspired by desktop presence detection automation

## Changelog

### Version 1.0.0
- Initial release
- Multi-site media control
- Four detection profiles
- Session statistics
- Desktop notifications
- Camera preview in popup
