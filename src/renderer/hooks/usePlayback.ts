import { useState, useRef, useCallback } from 'react';
import { RecordingMetadata } from '../types';
import { formatTime } from '../utils';

export const usePlayback = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [showPlaybackError, setShowPlaybackError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const showPlaybackErrorMessage = useCallback((message: string) => {
    setPlaybackError(message);
    setShowPlaybackError(true);
    setTimeout(() => {
      setShowPlaybackError(false);
      setPlaybackError(null);
    }, 5000);
  }, []);

  const hidePlaybackError = useCallback(() => {
    setShowPlaybackError(false);
    setPlaybackError(null);
  }, []);

  const playRecording = useCallback(async (recording: RecordingMetadata) => {
    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      const audio = new Audio();
      audioRef.current = audio;
      audio.addEventListener('loadedmetadata', () => {
        setDuration(audio.duration);
      });

      audio.addEventListener('timeupdate', () => {
        setCurrentTime(audio.currentTime);
      });

      audio.addEventListener('ended', () => {
        setPlayingId(null);
        setCurrentTime(0);
        if (audio.src.startsWith('blob:')) {
          URL.revokeObjectURL(audio.src);
        }
        audioRef.current = null;
      });

      audio.addEventListener('error', () => {
        let errorMessage = 'Failed to play recording';
        
        if (audio.error) {
          switch (audio.error.code) {
            case MediaError.MEDIA_ERR_ABORTED:
              errorMessage = 'Playback aborted';
              break;
            case MediaError.MEDIA_ERR_NETWORK:
              errorMessage = 'Network error during playback';
              break;
            case MediaError.MEDIA_ERR_DECODE:
              errorMessage = 'Recording file corrupted';
              break;
            case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:
              errorMessage = 'Recording file format not supported';
              break;
          }
        }
        
        showPlaybackErrorMessage(errorMessage);
        setPlayingId(null);
        if (audio.src.startsWith('blob:')) {
          URL.revokeObjectURL(audio.src);
        }
        audioRef.current = null;
      });

      const audioData = await (window as any).electronAPI.getRecordingData(recording.filename);
      const audioBlob = new Blob([audioData], { type: 'audio/webm' });
      const blobUrl = URL.createObjectURL(audioBlob);
      audio.src = blobUrl;
      
      setPlayingId(recording.id);
      setCurrentTime(0);
      
      await audio.play();
    } catch (error) {
      console.error('Error playing recording:', error);
      showPlaybackErrorMessage('Failed to play recording. Recording file may be corrupted.');
    }
  }, [showPlaybackErrorMessage]);

  const pausePlayback = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
  }, []);

  const resumePlayback = useCallback(() => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play();
    }
  }, []);

  const stopPlayback = useCallback(() => {
    if (audioRef.current) {
      if (audioRef.current.src.startsWith('blob:')) {
        URL.revokeObjectURL(audioRef.current.src);
      }
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlayingId(null);
      setCurrentTime(0);
      audioRef.current = null;
    }
  }, []);

  const seekTo = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  const isPlaying = useCallback((recordingId: string) => {
    return playingId === recordingId;
  }, [playingId]);

  const getPlaybackProgress = useCallback(() => {
    if (duration === 0) return 0;
    return (currentTime / duration) * 100;
  }, [currentTime, duration]);

  const formattedCurrentTime = formatTime(currentTime);
  const formattedDuration = formatTime(duration);

  return {
    playingId,
    currentTime,
    duration,
    playbackError,
    showPlaybackError,
    playRecording,
    pausePlayback,
    resumePlayback,
    stopPlayback,
    seekTo,
    isPlaying,
    getPlaybackProgress,
    formattedCurrentTime,
    formattedDuration,
    showPlaybackErrorMessage,
    hidePlaybackError
  };
};
