import { AUDIO_CONSTANTS, ERROR_MESSAGES } from '../constants';
import { ErrorType } from '../types';

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
  
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Б';
  
  const k = 1024;
  const sizes = ['Б', 'КБ', 'МБ', 'ГБ'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const generateFilename = (id: string): string => {
  return `recording_${id}${AUDIO_CONSTANTS.FILE_EXTENSION}`;
};

export const getErrorMessage = (errorType: ErrorType, specificError?: string): string => {
  const errorMessages = ERROR_MESSAGES[errorType.toUpperCase() as keyof typeof ERROR_MESSAGES];
  
  if (typeof errorMessages === 'object' && specificError) {
    return errorMessages[specificError as keyof typeof errorMessages] || specificError;
  }
  
  return specificError || 'Сталася невідома помилка';
};

export const isMediaRecorderSupported = (): boolean => {
  return typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(AUDIO_CONSTANTS.MIME_TYPE);
};

export const isSystemAudioSupported = (): boolean => {
  return typeof navigator !== 'undefined' && 
         'mediaDevices' in navigator && 
         'getDisplayMedia' in navigator.mediaDevices;
};

export const isWebAudioSupported = (): boolean => {
  return typeof AudioContext !== 'undefined' || typeof (window as any).webkitAudioContext !== 'undefined';
};

export const createAudioContext = (): AudioContext | null => {
  const AudioContextClass = AudioContext || (window as any).webkitAudioContext;
  return AudioContextClass ? new AudioContextClass() : null;
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

export const lerp = (start: number, end: number, factor: number): number => {
  return start + (end - start) * factor;
};

export const volumeToPercentage = (volume: number): number => {
  return Math.round(volume * 100);
};

export const getVolumeDescription = (volume: number): string => {
  const { VOLUME_LEVELS } = AUDIO_CONSTANTS;
  
  if (volume < VOLUME_LEVELS.SILENT) return 'Безшумно';
  if (volume < VOLUME_LEVELS.QUIET) return 'Тихо';
  if (volume < VOLUME_LEVELS.MODERATE) return 'Помірно';
  if (volume < VOLUME_LEVELS.LOUD) return 'Гучно';
  if (volume < VOLUME_LEVELS.VERY_LOUD) return 'Дуже гучно';
  return 'Максимум';
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};

export const downloadFile = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
