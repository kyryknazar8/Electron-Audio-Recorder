export type { RecordingMetadata, ElectronAPI } from './electron';
import type { RecordingMetadata } from './electron';

import './electron';

export type RecordingState = 'idle' | 'recording' | 'paused';

export type AudioSource = 'microphone' | 'system';

export type ErrorType = 'permission' | 'device' | 'recording' | 'system' | 'network';

export type Theme = 'light' | 'dark';

export interface RecorderProps {
  onRecordingSaved: (recording: RecordingMetadata) => void;
}

export interface RecordListProps {
  recordings: RecordingMetadata[];
  onRecordingDeleted: (id: string) => void;
}

export interface AudioVisualizerProps {
  stream: MediaStream | null;
  isRecording: boolean;
  width?: number;
  height?: number;
}

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
}

export interface RecorderState {
  recordingState: RecordingState;
  duration: number;
  error: string | null;
  errorType: ErrorType | null;
  showError: boolean;
  hasPermission: boolean | null;
  audioSource: AudioSource;
  systemAudioSupported: boolean;
  visualizationStream: MediaStream | null;
  audioDevices: MediaDeviceInfo[];
  selectedDeviceId: string;
}

export interface RecordListState {
  playingId: string | null;
  currentTime: number;
  duration: number;
  playbackError: string | null;
  showPlaybackError: boolean;
}

export interface VisualizationConfig {
  width: number;
  height: number;
  barCount: number;
  barWidth: number;
  barSpacing: number;
  maxBarHeight: number;
  animationSpeed: number;
}
