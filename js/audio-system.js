var audioSystem = (() => {
  // ==========================================
  // 🎵 CONFIGURATION (Change Music & Photo Here)
  // ==========================================
  const MUSIC_SRC = 'music/Until I Found You - Em Beihold Version_musicaldown.com_1780411738.mp3';
  
  let audio = null;
  let isPlaying = false;
  let duration = 0;
  
  // Format time (e.g. 1:30)
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const init = () => {
    // Create audio element
    audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    
    // UI Elements
    const triggerBtn = document.getElementById('music-trigger-btn');
    const closeBtn = document.getElementById('music-close-btn');
    const expandedPlayer = document.getElementById('music-player-expanded');
    
    // Player Controls
    const expPlayPauseBtn = document.getElementById('expanded-play-pause-btn');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationTimeEl = document.getElementById('duration-time');
    const volumeSlider = document.getElementById('volume-slider');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // Toggle Play/Pause
    const togglePlay = (e) => {
      if (e) e.stopPropagation();
      
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        expPlayPauseBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
      } else {
        audio.play().catch(e => console.log('Audio play failed', e));
        isPlaying = true;
        expPlayPauseBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
      }
    };

    if (expPlayPauseBtn) expPlayPauseBtn.addEventListener('click', togglePlay);

    // Show/Hide Expanded Player
    if (triggerBtn) {
      triggerBtn.addEventListener('click', () => {
        triggerBtn.classList.add('hidden');
        closeBtn.classList.remove('hidden');
        expandedPlayer.classList.remove('hidden');
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        closeBtn.classList.add('hidden');
        triggerBtn.classList.remove('hidden');
        expandedPlayer.classList.add('hidden');
      });
    }

    // Audio Metadata Loaded
    audio.addEventListener('loadedmetadata', () => {
      duration = audio.duration;
      if (durationTimeEl) durationTimeEl.textContent = formatTime(duration);
      if (progressBar) progressBar.max = Math.floor(duration);
    });

    // Time Update (Progress Bar)
    audio.addEventListener('timeupdate', () => {
      if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
      if (progressBar && !progressBar.isDragging) {
        progressBar.value = Math.floor(audio.currentTime);
      }
    });

    // Progress Bar Interaction
    if (progressBar) {
      progressBar.addEventListener('mousedown', () => { progressBar.isDragging = true; });
      progressBar.addEventListener('touchstart', () => { progressBar.isDragging = true; }, {passive: true});
      
      progressBar.addEventListener('input', () => {
        if (currentTimeEl) currentTimeEl.textContent = formatTime(progressBar.value);
      });
      
      progressBar.addEventListener('change', () => {
        audio.currentTime = progressBar.value;
        progressBar.isDragging = false;
      });
      progressBar.addEventListener('mouseup', () => { progressBar.isDragging = false; });
      progressBar.addEventListener('touchend', () => { progressBar.isDragging = false; });
    }

    // Volume Control
    if (volumeSlider) {
      volumeSlider.addEventListener('input', () => {
        audio.volume = volumeSlider.value / 100;
      });
    }

    // Prev/Next buttons (Since it's a single track, just restart or skip slightly)
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        audio.currentTime = 0;
        if (!isPlaying) togglePlay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        audio.currentTime = 0;
        if (!isPlaying) togglePlay();
      });
    }

    const playMusic = () => {
      if (!isPlaying) {
        audio.play().then(() => {
          isPlaying = true;
          if (expPlayPauseBtn) expPlayPauseBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
        }).catch(e => console.log('Auto-play blocked or failed', e));
      }
    };

    // Store globally so intro.js can call it
    window.audioSystem.playMusic = playMusic;
  };

  return { init, playMusic: () => {} }; // Initial dummy, will be overridden in init
})();

document.addEventListener('DOMContentLoaded', audioSystem.init);
