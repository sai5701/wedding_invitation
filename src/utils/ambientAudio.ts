const WEDDING_SONG_SRC =
  '/assets/aistudio/AudioTranscriberAI_Apna_Bana_Le_Piya_Flute_Cover_Divyansh_Shrivastava_Arijit_Singh_Bhediya__1__f3d36cf8.mp3';

// Background wedding song controller using the uploaded MP3 with automatic full-song looping.
// Plays only when explicitly triggered, pauses automatically when the user leaves Chrome/tab,
// and resumes from the paused position when the user returns.
class AmbientAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private hasActivated = false;
  private manuallyPaused = false;
  private pausedByBackground = false;
  private lifecycleAttached = false;
  private resumeGestureAttached = false;
  private listeners = new Set<(playing: boolean) => void>();

  private notifyListeners(): void {
    this.listeners.forEach((cb) => cb(this.isPlaying));
  }

  public subscribe(cb: (playing: boolean) => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;

    this.attachLifecycleListeners();

    if (!this.audio) {
      const audio = new Audio(WEDDING_SONG_SRC);
      audio.preload = 'auto';
      audio.loop = true;
      audio.volume = 0.7;

      // Fallback loop handler in case a browser fires 'ended' despite loop = true
      audio.addEventListener('ended', () => {
        if (!this.manuallyPaused && !this.pausedByBackground && this.isPlaying) {
          audio.currentTime = 0;
          void audio.play().catch(() => {});
        }
      });

      audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.notifyListeners();
      });

      audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notifyListeners();
      });

      this.audio = audio;
    }

    return this.audio;
  }

  private attachLifecycleListeners(): void {
    if (this.lifecycleAttached || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }
    this.lifecycleAttached = true;

    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        this.pauseForBackground();
      } else if (document.visibilityState === 'visible') {
        this.resumeFromBackground();
      }
    };

    const handlePageHide = () => {
      this.pauseForBackground();
    };

    const handlePageShow = () => {
      if (!document.hidden) {
        this.resumeFromBackground();
      }
    };

    const handleWindowFocus = () => {
      if (!document.hidden && this.pausedByBackground) {
        this.resumeFromBackground();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('focus', handleWindowFocus);
  }

  private attachResumeGestureFallback(): void {
    if (this.resumeGestureAttached || typeof window === 'undefined') return;
    this.resumeGestureAttached = true;

    const resumeOnNextTap = () => {
      this.resumeGestureAttached = false;
      window.removeEventListener('pointerdown', resumeOnNextTap);
      window.removeEventListener('touchstart', resumeOnNextTap);
      window.removeEventListener('keydown', resumeOnNextTap);

      if (this.hasActivated && !this.manuallyPaused && !document.hidden) {
        this.pausedByBackground = false;
        this.start();
      }
    };

    window.addEventListener('pointerdown', resumeOnNextTap, { passive: true, once: true });
    window.addEventListener('touchstart', resumeOnNextTap, { passive: true, once: true });
    window.addEventListener('keydown', resumeOnNextTap, { passive: true, once: true });
  }

  private pauseForBackground(): void {
    if (!this.hasActivated) return;
    const wasActive = this.isPlaying || (this.audio && !this.audio.paused);
    if (wasActive && !this.manuallyPaused) {
      this.pausedByBackground = true;
    }
    this.isPlaying = false;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    this.notifyListeners();
  }

  private resumeFromBackground(): void {
    if (!this.hasActivated || this.manuallyPaused || !this.pausedByBackground) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.pausedByBackground = false;
    this.start();
  }

  public preload(): void {
    this.ensureAudio();
  }

  public startFromInvitation(): boolean {
    this.hasActivated = true;
    this.manuallyPaused = false;
    this.pausedByBackground = false;
    return this.start();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.manuallyPaused = true;
      this.pausedByBackground = false;
      this.stop();
      return false;
    }
    this.hasActivated = true;
    this.manuallyPaused = false;
    this.pausedByBackground = false;
    return this.start();
  }

  public start(): boolean {
    const audio = this.ensureAudio();
    if (!audio) return false;

    this.isPlaying = true;
    audio.loop = true;

    if (!audio.paused) {
      this.notifyListeners();
      return true;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (this.manuallyPaused || this.pausedByBackground || (typeof document !== 'undefined' && document.hidden)) {
            audio.pause();
            this.isPlaying = false;
            this.notifyListeners();
          } else {
            this.isPlaying = true;
            this.notifyListeners();
          }
        })
        .catch(() => {
          this.isPlaying = false;
          this.notifyListeners();
          if (this.hasActivated && !this.manuallyPaused) {
            this.attachResumeGestureFallback();
          }
        });
    }

    this.notifyListeners();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    this.notifyListeners();
  }
}

export const ambientAudio = new AmbientAudioEngine();
