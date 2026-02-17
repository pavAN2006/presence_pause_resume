# Troubleshooting Common Errors

## ✅ FIXED: "Could not load icon" Error

The icons have been recreated and are now valid PNG files. If you still see this error:

### Solution 1: Verify Files
Run the checker script:
```bash
python3 check_files.py
```

You should see all ✓ checkmarks. If any files are missing, re-download the extension.

### Solution 2: Check Folder Structure
Your folder should look like this:
```
presence-bot-extension/
├── manifest.json
├── background.js
├── content.js
├── popup.html
├── popup.js
├── detector.html
├── detector.js
├── icons/              ← Make sure this folder exists!
│   ├── icon16.png     ← 16x16 pixels
│   ├── icon48.png     ← 48x48 pixels
│   └── icon128.png    ← 128x128 pixels
├── README.md
└── INSTALLATION.md
```

### Solution 3: Reload the Extension
If you already tried loading it:
1. Go to `chrome://extensions/`
2. Find "Presence Bot" in the list
3. Click the refresh icon 🔄
4. OR click "Remove" and load it again

---

## Other Common Errors

### "Could not load manifest"

**Cause:** manifest.json file is corrupted or has syntax errors

**Solution:**
1. Re-download the manifest.json file
2. Make sure it's not opened/edited in a program that changes encoding
3. Verify it's valid JSON: `python3 -m json.tool manifest.json`

### "Service worker registration failed"

**Cause:** background.js has errors or is missing

**Solution:**
1. Check that background.js exists in the folder
2. Don't modify the file unless you know JavaScript
3. Re-download if corrupted

### "Extensions cannot access chrome:// URLs"

**Cause:** Trying to use extension on restricted pages

**Solution:**
- Extensions don't work on chrome://extensions/ or other chrome:// pages
- Test on YouTube or any regular website instead

### Extension loads but icon doesn't appear

**Solution:**
1. Click the puzzle piece icon 🧩 in Chrome toolbar
2. Find "Presence Bot" in the dropdown
3. Click the pin 📌 icon to pin it to toolbar

### Camera permission denied

**Solution:**
1. Click the camera icon 📷 in the address bar
2. Change permission to "Allow"
3. Refresh the page
4. In popup, click "Test Camera Access" again

### Detector window immediately closes

**Solution:**
- This is normal if detection is disabled
- Toggle "Enable Detection" to ON
- The window should stay open (you can minimize it)

### Video doesn't pause/resume

**Solution 1 - Enable Detection:**
- Make sure toggle is ON (green indicator)
- Check detector window is running (look in taskbar)

**Solution 2 - Refresh Page:**
- Reload the YouTube/Netflix page
- Extension needs to inject its scripts

**Solution 3 - Check Console:**
- Press F12 on the media page
- Look for errors in Console tab
- Common issue: Content script didn't load

### Face not detected even though I'm present

**Solution:**
- Improve room lighting
- Face the camera directly
- Move closer to camera
- Switch to "Movie" profile (lower threshold)
- Clean your webcam lens

### Too many false pauses

**Solution:**
- Switch to "Focus" profile (needs higher confidence)
- Reduce camera shake/movement
- Make sure no objects look like faces in background

---

## Installation Checklist

Before loading the extension, verify:

- [ ] All 7 JS/HTML files are present
- [ ] manifest.json exists and is valid
- [ ] icons/ folder exists
- [ ] All 3 icon files (16, 48, 128) are present
- [ ] Files are in a single folder (not nested)
- [ ] Folder is NOT inside Downloads (Chrome sometimes blocks)

## Still Having Issues?

1. **Try Firefox instead:**
   - Go to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on"
   - Select manifest.json

2. **Check file permissions:**
   - Make sure files aren't read-only
   - Folder should have normal permissions

3. **Browser console:**
   - Right-click extension icon → "Inspect popup"
   - Check for JavaScript errors

4. **Clean reinstall:**
   - Remove extension completely
   - Restart browser
   - Load extension again

---

## Verification Commands

Run these in terminal from extension folder:

```bash
# Check all files exist
python3 check_files.py

# Validate manifest
python3 -m json.tool manifest.json

# Check icon files
file icons/*.png

# List all files
ls -la
```

All commands should succeed without errors.
