# Installation Guide

## Quick Start (5 minutes)

### For Chrome/Edge/Brave

1. **Download the extension**
   - Download this folder or clone the repository
   - Make sure all files are in one folder

2. **Open Extension Settings**
   - Open Chrome/Edge/Brave
   - Type `chrome://extensions/` in the address bar and press Enter
   - OR click the puzzle icon → "Manage Extensions"

3. **Enable Developer Mode**
   - Toggle "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to and select the extension folder
   - The extension should now appear in your extensions list

5. **Grant Camera Permission**
   - Click the extension icon in the toolbar
   - Click "Test Camera Access"
   - Allow camera access when prompted
   - You should see yourself in the preview!

6. **Start Using**
   - Toggle "Enable Detection" to ON
   - A detector window will open (you can minimize it)
   - Open YouTube or Netflix and start watching
   - Walk away from your computer - video will pause after a few seconds
   - Return - video will resume automatically!

### For Firefox

1. **Download the extension**
   - Download this folder or clone the repository

2. **Open Add-ons Debug Page**
   - Type `about:debugging#/runtime/this-firefox` in the address bar
   - OR go to Menu → Add-ons → Settings gear → Debug Add-ons

3. **Load Temporary Add-on**
   - Click "Load Temporary Add-on..."
   - Navigate to the extension folder
   - Select the `manifest.json` file

4. **Grant Camera Permission**
   - Click the extension icon
   - Click "Test Camera Access"
   - Allow camera access when prompted

5. **Start Using**
   - Same as Chrome instructions above

## Detailed Setup

### System Requirements

- **Browser:** Chrome 88+, Edge 88+, Firefox 89+, or Brave
- **Webcam:** Any USB or built-in webcam
- **Operating System:** Windows, macOS, or Linux

### File Structure

Your extension folder should contain:
```
presence-bot-extension/
├── manifest.json
├── background.js
├── content.js
├── popup.html
├── popup.js
├── detector.html
├── detector.js
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md
└── INSTALLATION.md
```

### Permissions Explained

The extension requests these permissions:
- **Camera** - To detect your face
- **Storage** - To save your settings and statistics
- **Notifications** - To show pause/resume alerts (optional)
- **Active Tab** - To control media on current tab
- **Host Permissions** - To inject control scripts into media sites

### First Use Tips

1. **Test with YouTube First**
   - YouTube is the most reliable for testing
   - Open a video and enable detection
   - Cover your face with your hand to simulate being away

2. **Adjust Profile if Needed**
   - Start with "Casual" profile
   - If it pauses too quickly, switch to "Movie" mode
   - If it's too slow, try "Work" or "Focus" mode

3. **Lighting Matters**
   - Face detection works best with good lighting
   - Face the camera directly
   - Avoid backlighting (light behind you)

4. **Minimize the Detector Window**
   - The detector window must stay open, but you can minimize it
   - It will appear in your taskbar when minimized
   - Don't close it - toggle "Enable Detection" OFF instead

## Troubleshooting

### Camera Access Denied

**Solution:**
1. Click the camera icon in your browser's address bar
2. Set camera permission to "Allow"
3. Refresh the detector page

### Extension Won't Load

**Solution:**
1. Check all files are present in the folder
2. Verify `manifest.json` is valid (no syntax errors)
3. Try loading in a fresh browser profile

### Media Not Pausing

**Solution:**
1. Ensure detection is enabled (green indicator)
2. Check detector window is open and showing video
3. Refresh the media page
4. Check browser console for errors (F12 → Console)

### Detector Window Keeps Closing

**Solution:**
- This happens when detection is disabled
- Keep detection enabled while using
- The window should stay open (can be minimized)

### Face Not Detected Despite Being Present

**Solution:**
1. Improve lighting in your room
2. Move closer to camera
3. Switch to "Movie" profile (lower threshold)
4. Clean your webcam lens

### Too Many False Triggers

**Solution:**
1. Switch to "Focus" profile (higher confidence needed)
2. Reduce camera movement
3. Remove objects that might look like faces
4. Ensure stable seating position

## Updating the Extension

When you modify files:
1. Go to `chrome://extensions/`
2. Click the refresh icon on the extension card
3. OR disable and re-enable the extension

## Uninstalling

1. Go to `chrome://extensions/`
2. Click "Remove" on the Presence Bot extension
3. Confirm removal
4. Delete the extension folder from your computer

## Privacy Notes

- All processing is local (nothing sent to internet)
- No images are saved or transmitted
- Camera only active when detection is enabled
- You can verify by checking browser permissions

## Performance Tips

- Close detector window when not in use (toggle detection OFF)
- Use "Casual" or "Movie" profile to reduce CPU usage
- Detector runs at 5 FPS to balance accuracy and performance

## Next Steps

After installation:
1. Read the main README.md for feature details
2. Experiment with different profiles
3. Set up notifications if desired
4. Check statistics to see how often you take breaks!

## Getting Help

If you encounter issues:
1. Check this troubleshooting guide
2. Open browser console (F12) for error messages
3. Verify camera works in other applications
4. Try disabling other extensions temporarily

## Advanced Configuration

Settings are stored in Chrome's local storage:
- `enabled` - Detection on/off
- `notifications` - Notification preference
- `profile` - Current profile (work/movie/focus/casual)
- `pauseCount` - Total pauses
- `resumeCount` - Total resumes

You can reset these via the extension popup or browser DevTools.
