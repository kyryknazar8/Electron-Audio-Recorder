import { useState, useEffect, useRef, useCallback } from 'react';
import { RecordingMetadata, RecordingState, AudioSource, ErrorType } from '../types';
import { AUDIO_CONSTANTS } from '../constants';
import { getErrorMessage } from '../utils';

export const useRecording = () => {
  // Recording state management
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<ErrorType | null>(null);
  const [showError, setShowError] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [audioSource, setAudioSource] = useState<AudioSource>('microphone');
  const [systemAudioSupported, setSystemAudioSupported] = useState<boolean>(false);
  const [visualizationStream, setVisualizationStream] = useState<MediaStream | null>(null);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');
  const [savedRecording, setSavedRecording] = useState<RecordingMetadata | null>(null);

  // Refs for managing recording resources
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const currentDurationRef = useRef<number>(0);

  // Show error message with auto-hide after duration
  const showErrorMessage = useCallback((message: string, type: ErrorType) => {
    setError(message);
    setErrorType(type);
    setShowError(true);
    setTimeout(() => {
      setShowError(false);
      setError(null);
      setErrorType(null);
    }, AUDIO_CONSTANTS.ERROR_DISPLAY_DURATION);
  }, []);

  // Hide error message manually
  const hideError = useCallback(() => {
    setShowError(false);
    setError(null);
    setErrorType(null);
  }, []);

  useEffect(() => {
    const checkSystemAudioSupport = () => {
      const supported = typeof navigator !== 'undefined' && 
                       'mediaDevices' in navigator && 
                       'getDisplayMedia' in navigator.mediaDevices;
      setSystemAudioSupported(supported);
    };
    
    checkSystemAudioSupport();
  }, []);

  const getAudioDevices = useCallback(async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioInputs = devices.filter(device => device.kind === 'audioinput');
      setAudioDevices(audioInputs);
      
      if (audioInputs.length > 0 && !selectedDeviceId) {
        setSelectedDeviceId(audioInputs[0].deviceId);
      }
    } catch (error) {
      console.error('Error getting audio devices:', error);
      showErrorMessage('Failed to get audio devices list', 'device');
    }
  }, [selectedDeviceId, showErrorMessage]);

  const checkAudioPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: { deviceId: selectedDeviceId ? { exact: selectedDeviceId } : undefined } 
      });
      setHasPermission(true);
      stream.getTracks().forEach(track => track.stop());
    } catch (error: any) {
      setHasPermission(false);
      let errorType: ErrorType = 'permission';
      let message = 'Microphone access denied';
      
      if (error.name === 'NotFoundError') {
        errorType = 'device';
        message = 'Microphone not found';
      } else if (error.name === 'NotAllowedError') {
        errorType = 'permission';
        message = 'Microphone access not allowed';
      }
      
      showErrorMessage(message, errorType);
    }
  }, [selectedDeviceId, showErrorMessage]);

  const getMediaStream = useCallback(async (): Promise<MediaStream | null> => {
    try {
      let stream: MediaStream;
      
      if (audioSource === 'system') {
        stream = await navigator.mediaDevices.getDisplayMedia({
          audio: true,
          video: false
        });
      } else {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { deviceId: selectedDeviceId ? { exact: selectedDeviceId } : undefined }
        });
      }
      
      setVisualizationStream(stream);
      return stream;
    } catch (error: any) {
      let errorType: ErrorType = 'permission';
      let message = 'Failed to get access to audio';
      
      if (error.name === 'NotAllowedError') {
        errorType = 'permission';
        message = audioSource === 'system' ? 
          'System audio access denied' : 
          'Microphone access denied';
      } else if (error.name === 'NotFoundError') {
        errorType = 'device';
        message = 'Audio device not found';
      } else if (error.name === 'NotSupportedError') {
        errorType = 'system';
        message = 'System audio not supported';
      }
      
      showErrorMessage(message, errorType);
      return null;
    }
  }, [audioSource, selectedDeviceId, showErrorMessage]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await getMediaStream();
      if (!stream) return;

      streamRef.current = stream;
      audioChunksRef.current = [];
      currentDurationRef.current = 0;

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: AUDIO_CONSTANTS.MIME_TYPE,
        audioBitsPerSecond: AUDIO_CONSTANTS.AUDIO_BITS_PER_SECOND
      });

      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        try {
          const audioBlob = new Blob(audioChunksRef.current, { type: AUDIO_CONSTANTS.MIME_TYPE });
          const recordingId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          const filename = `recording_${recordingId}${AUDIO_CONSTANTS.FILE_EXTENSION}`;
          
          const actualDuration = currentDurationRef.current;
          
          const metadata: RecordingMetadata = {
            id: recordingId,
            filename,
            timestamp: new Date().toISOString(),
            duration: actualDuration,
            size: audioBlob.size,
            audioSource: audioSource
          };

          const audioArrayBuffer = await audioBlob.arrayBuffer();
          const savedMetadata = await (window as any).electronAPI.saveRecording(audioArrayBuffer, actualDuration, audioSource);
          
          setSavedRecording(savedMetadata || metadata);
          
          setTimeout(() => {
            setSavedRecording(null);
          }, 100);
        } catch (error) {
          console.error('Error saving recording:', error);
          showErrorMessage('Failed to save recording', 'recording');
        }
      };

      mediaRecorder.start();
      setRecordingState('recording');
      setDuration(0);

      timerRef.current = setInterval(() => {
        setDuration(prev => {
          const newDuration = prev + AUDIO_CONSTANTS.TIMER_INTERVAL / 1000;
          currentDurationRef.current = newDuration;
          return newDuration;
        });
      }, AUDIO_CONSTANTS.TIMER_INTERVAL);

    } catch (error: any) {
      console.error('Error starting recording:', error);
      showErrorMessage('Failed to start recording', 'recording');
    }
  }, [getMediaStream, duration, audioSource, showErrorMessage]);

  const togglePause = useCallback(() => {
    if (!mediaRecorderRef.current) return;

    if (recordingState === 'recording') {
      mediaRecorderRef.current.pause();
      setRecordingState('paused');
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    } else if (recordingState === 'paused') {
      mediaRecorderRef.current.resume();
      setRecordingState('recording');
      timerRef.current = setInterval(() => {
        setDuration(prev => {
          const newDuration = prev + AUDIO_CONSTANTS.TIMER_INTERVAL / 1000;
          currentDurationRef.current = newDuration;
          return newDuration;
        });
      }, AUDIO_CONSTANTS.TIMER_INTERVAL);
    }
  }, [recordingState]);

  const stopRecording = useCallback(() => {
    if (!mediaRecorderRef.current) return;

    mediaRecorderRef.current.stop();
    setRecordingState('idle');
    setDuration(0);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    setVisualizationStream(null);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return {
    recordingState,
    duration,
    error,
    errorType,
    showError,
    hasPermission,
    audioSource,
    systemAudioSupported,
    visualizationStream,
    audioDevices,
    selectedDeviceId,
    savedRecording,
    showErrorMessage,
    hideError,
    getAudioDevices,
    checkAudioPermission,
    startRecording,
    togglePause,
    stopRecording,
    setAudioSource,
    setSelectedDeviceId
  };
};
