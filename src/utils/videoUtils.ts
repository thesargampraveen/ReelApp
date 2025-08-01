export class VideoPlaybackManager {
  private static instance: VideoPlaybackManager;
  private currentPlayingVideo: string | null = null;
  private videoCallbacks: Map<string, () => void> = new Map();

  static getInstance(): VideoPlaybackManager {
    if (!VideoPlaybackManager.instance) {
      VideoPlaybackManager.instance = new VideoPlaybackManager();
    }
    return VideoPlaybackManager.instance;
  }

  setCurrentPlayingVideo(videoId: string): void {
    if (this.currentPlayingVideo && this.currentPlayingVideo !== videoId) {
      const pauseCallback = this.videoCallbacks.get(this.currentPlayingVideo);
      if (pauseCallback) {
        pauseCallback();
      }
    }
    this.currentPlayingVideo = videoId;
  }

  registerVideo(videoId: string, pauseCallback: () => void): void {
    this.videoCallbacks.set(videoId, pauseCallback);
  }

  unregisterVideo(videoId: string): void {
    this.videoCallbacks.delete(videoId);
    if (this.currentPlayingVideo === videoId) {
      this.currentPlayingVideo = null;
    }
  }

  pauseCurrentVideo(): void {
    if (this.currentPlayingVideo) {
      const pauseCallback = this.videoCallbacks.get(this.currentPlayingVideo);
      if (pauseCallback) {
        pauseCallback();
      }
    }
  }

  getCurrentPlayingVideo(): string | null {
    return this.currentPlayingVideo;
  }
}