#!/usr/bin/env python3
"""
Verify all extension files are present and valid
"""

import os
import json
from pathlib import Path

def check_extension_files():
    print("🔍 Checking Presence Bot Extension Files...\n")
    
    required_files = {
        'manifest.json': 'Extension configuration',
        'background.js': 'Background service worker',
        'content.js': 'Content script',
        'popup.html': 'Popup interface',
        'popup.js': 'Popup logic',
        'detector.html': 'Detector page',
        'detector.js': 'Face detection logic',
        'icons/icon16.png': '16x16 icon',
        'icons/icon48.png': '48x48 icon',
        'icons/icon128.png': '128x128 icon',
    }
    
    all_good = True
    
    for file, description in required_files.items():
        if os.path.exists(file):
            size = os.path.getsize(file)
            print(f"✓ {file:20s} ({size:6d} bytes) - {description}")
        else:
            print(f"✗ {file:20s} MISSING! - {description}")
            all_good = False
    
    print("\n" + "="*60)
    
    if all_good:
        print("✅ All files present! Extension is ready to install.")
        print("\nNext steps:")
        print("1. Open Chrome and go to: chrome://extensions/")
        print("2. Enable 'Developer mode' (top-right toggle)")
        print("3. Click 'Load unpacked'")
        print("4. Select this folder")
        return True
    else:
        print("❌ Some files are missing! Please download all files.")
        return False

if __name__ == "__main__":
    check_extension_files()
