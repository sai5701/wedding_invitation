const WEDDING_SONG_SRC =
  '/assets/aistudio/AudioTranscriberAI_Apna_Bana_Le_Piya_Flute_Cover_Divyansh_Shrivastava_Arijit_Singh_Bhediya__1__f3d36cf8.mp3';

// Background wedding song controller using the uploaded MP3 with automatic full-song looping.
// Plays only when explicitly triggered (e.g. clicking "Tap to Open Invitation" or the music toggle).
class AmbientAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private manuallyPaused = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;

    if (!this.audio) {
      const audio = new Audio(WEDDING_SONG_SRC);
      audio.preload = 'auto';
      audio.loop = true;
      audio.volume = 0.7;

      // Fallback loop handler in case a browser fires 'ended' despite loop = true
      audio.addEventListener('ended', () => {
        if (!this.manuallyPaused && this.isPlaying) {
          audio.currentTime = 0;
          void audio.play().catch(() => {});
        }
      });

      this.audio = audio;
    }

    return this.audio;
  }

  public preload(): void {
    this.ensureAudio();
  }

  public startFromInvitation(): boolean {
    this.manuallyPaused = false;
    return this.start();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.manuallyPaused = true;
      this.stop();
      return false;
    }
    this.manuallyPaused = false;
    return this.start();
  }

  public start(): boolean {
    const audio = this.ensureAudio();
    if (!audio) return false;

    this.isPlaying = true;
    audio.loop = true;

    if (!audio.paused) {
      return true;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (this.manuallyPaused) {
            audio.pause();
          }
        })
        .catch(() => {
          this.isPlaying = false;
        });
    }

    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
