// Content script for controlling media playback on various sites

// Listen for pause/resume commands from background
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PAUSE_MEDIA') {
    pauseMedia();
  } else if (message.type === 'RESUME_MEDIA') {
    resumeMedia();
  }
  return true;
});

// Pause media on the current page
function pauseMedia() {
  const hostname = window.location.hostname;
  
  // YouTube
  if (hostname.includes('youtube.com')) {
    const video = document.querySelector('video');
    if (video && !video.paused) {
      video.pause();
      console.log('Presence Bot: Paused YouTube video');
    }
  }
  
  // Netflix
  else if (hostname.includes('netflix.com')) {
    const video = document.querySelector('video');
    if (video && !video.paused) {
      video.pause();
      console.log('Presence Bot: Paused Netflix video');
    }
  }
  
  // Twitch
  else if (hostname.includes('twitch.tv')) {
    const video = document.querySelector('video');
    if (video && !video.paused) {
      video.pause();
      console.log('Presence Bot: Paused Twitch stream');
    }
  }
  
  // Spotify Web Player
  else if (hostname.includes('open.spotify.com')) {
    const playButton = document.querySelector('[data-testid="control-button-playpause"]');
    if (playButton && playButton.getAttribute('aria-label')?.includes('Pause')) {
      playButton.click();
      console.log('Presence Bot: Paused Spotify');
    }
  }
  
  // Generic HTML5 video
  else {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
      if (!video.paused) {
        video.pause();
        console.log('Presence Bot: Paused HTML5 video');
      }
    });
  }
  
  // Generic HTML5 audio
  const audios = document.querySelectorAll('audio');
  audios.forEach(audio => {
    if (!audio.paused) {
      audio.pause();
      console.log('Presence Bot: Paused HTML5 audio');
    }
  });
}

// Resume media on the current page
function resumeMedia() {
  const hostname = window.location.hostname;
  
  // YouTube
  if (hostname.includes('youtube.com')) {
    const video = document.querySelector('video');
    if (video && video.paused) {
      video.play().catch(err => console.log('Autoplay prevented:', err));
      console.log('Presence Bot: Resumed YouTube video');
    }
  }
  
  // Netflix
  else if (hostname.includes('netflix.com')) {
    const video = document.querySelector('video');
    if (video && video.paused) {
      video.play().catch(err => console.log('Autoplay prevented:', err));
      console.log('Presence Bot: Resumed Netflix video');
    }
  }
  
  // Twitch
  else if (hostname.includes('twitch.tv')) {
    const video = document.querySelector('video');
    if (video && video.paused) {
      video.play().catch(err => console.log('Autoplay prevented:', err));
      console.log('Presence Bot: Resumed Twitch stream');
    }
  }
  
  // Spotify Web Player
  else if (hostname.includes('open.spotify.com')) {
    const playButton = document.querySelector('[data-testid="control-button-playpause"]');
    if (playButton && playButton.getAttribute('aria-label')?.includes('Play')) {
      playButton.click();
      console.log('Presence Bot: Resumed Spotify');
    }
  }
  
  // Generic HTML5 video
  else {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
      if (video.paused) {
        video.play().catch(err => console.log('Autoplay prevented:', err));
        console.log('Presence Bot: Resumed HTML5 video');
      }
    });
  }
  
  // Generic HTML5 audio
  const audios = document.querySelectorAll('audio');
  audios.forEach(audio => {
    if (audio.paused) {
      audio.play().catch(err => console.log('Autoplay prevented:', err));
      console.log('Presence Bot: Resumed HTML5 audio');
    }
  });
}

console.log('Presence Bot content script loaded');
