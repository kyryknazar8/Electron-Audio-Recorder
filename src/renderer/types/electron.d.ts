export interface RecordingMetadata {
  id: string;
  filename: string;
  timestamp: string;
  duration: number;
  size: number;
  audioSource: 'microphone' | 'system';
}

export interface ElectronAPI {
  getRecordings(): Promise<RecordingMetadata[]>;
  saveRecording(audioData: ArrayBuffer, duration: number, audioSource?: 'microphone' | 'system'): Promise<RecordingMetadata>;
  deleteRecording(id: string): Promise<boolean>;
  getRecordingPath(filename: string): Promise<string>;
  showSaveDialog(filename: string): Promise<string | null>;
  getRecordingData(filename: string): Promise<ArrayBuffer>;
  getRecordingUrl(filename: string): Promise<string>;
  startSystemAudioRecording(): Promise<boolean>;
  stopSystemAudioRecording(): Promise<ArrayBuffer | null>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
