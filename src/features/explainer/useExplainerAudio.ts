"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseExplainerAudioOptions {
  audioSrc?: string;
  getTimelineTime: () => number;
}

export interface UseExplainerAudioResult {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  isMuted: boolean;
  needsAudioGesture: boolean;
  playSynced: (fromStart: boolean) => void;
  pauseAudio: () => void;
  seekAudio: (seconds: number) => void;
  toggleMute: (isPlaying: boolean) => void;
  unlockAudio: () => void;
}

/**
 * Lazily fetches the voice-over MP3 into an in-memory Blob URL on first playback,
 * keeps audio time synchronized with the GSAP timeline, and revokes the Blob URL on unmount.
 */
export function useExplainerAudio({
  audioSrc = "/audio/ai-stack-explainer-vo.mp3",
  getTimelineTime,
}: UseExplainerAudioOptions): UseExplainerAudioResult {
  const audioRef = useRef<HTMLAudioElement>(null);
  const blobUrlRef = useRef<string | null>(null);
  const audioLoadedRef = useRef(false);
  const wantPlayRef = useRef(false);
  const isMountedRef = useRef(true);
  const getTimeRef = useRef(getTimelineTime);

  const [isMuted, setIsMuted] = useState(false);
  const [needsAudioGesture, setNeedsAudioGesture] = useState(false);

  useEffect(() => {
    getTimeRef.current = getTimelineTime;
  }, [getTimelineTime]);

  const ensureAudioLoaded = useCallback(async () => {
    if (audioLoadedRef.current || !audioRef.current) return;
    audioLoadedRef.current = true;
    try {
      const res = await fetch(audioSrc);
      if (!res.ok || !isMountedRef.current) {
        audioLoadedRef.current = false;
        return;
      }
      const blob = await res.blob();
      if (!isMountedRef.current) {
        audioLoadedRef.current = false;
        return;
      }
      const url = URL.createObjectURL(blob);
      blobUrlRef.current = url;
      if (audioRef.current) {
        audioRef.current.src = url;
      }
    } catch {
      audioLoadedRef.current = false;
    }
  }, [audioSrc]);

  useEffect(() => {
    isMountedRef.current = true;
    const audio = audioRef.current;
    return () => {
      isMountedRef.current = false;
      wantPlayRef.current = false;
      if (audio && !audio.paused) {
        audio.pause();
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, []);

  const playSynced = useCallback(
    (fromStart: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;
      wantPlayRef.current = true;

      const startNow = () => {
        if (!wantPlayRef.current || !isMountedRef.current || !audioRef.current) return;
        audioRef.current.currentTime = fromStart ? 0 : getTimeRef.current();
        audioRef.current.muted = isMuted;
        audioRef.current
          .play()
          .then(() => {
            if (isMountedRef.current) setNeedsAudioGesture(false);
          })
          .catch(() => {
            if (isMountedRef.current) setNeedsAudioGesture(true);
          });
      };

      if (!blobUrlRef.current) {
        void ensureAudioLoaded().then(startNow);
      } else {
        startNow();
      }
    },
    [ensureAudioLoaded, isMuted]
  );

  const pauseAudio = useCallback(() => {
    wantPlayRef.current = false;
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
  }, []);

  const seekAudio = useCallback((seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = seconds;
    }
  }, []);

  const toggleMute = useCallback((isPlaying: boolean) => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      const audio = audioRef.current;
      if (audio) {
        audio.muted = nextMuted;
        if (!nextMuted && isPlaying && audio.paused) {
          audio.currentTime = getTimeRef.current();
          audio
            .play()
            .then(() => setNeedsAudioGesture(false))
            .catch(() => {});
        }
      }
      return nextMuted;
    });
  }, []);

  const unlockAudio = useCallback(() => {
    setIsMuted(false);
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.currentTime = getTimeRef.current();
      audio
        .play()
        .then(() => setNeedsAudioGesture(false))
        .catch(() => {});
    }
  }, []);

  return {
    audioRef,
    isMuted,
    needsAudioGesture,
    playSynced,
    pauseAudio,
    seekAudio,
    toggleMute,
    unlockAudio,
  };
}
