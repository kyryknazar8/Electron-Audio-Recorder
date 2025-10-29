import { contextBridge, ipcRenderer } from 'electron';

import type { RecordingMetadata, ElectronAPI } from '../../renderer/types/electron';

const electronAPI: ElectronAPI = {
  getRecordings: (): Promise<RecordingMetadata[]> => 
    ipcRenderer.invoke('get-recordings'),
  
  saveRecording: (audioData: ArrayBuffer, duration: number, audioSource: 'microphone' | 'system' = 'microphone'): Promise<RecordingMetadata> => 
    ipcRenderer.invoke('save-recording', audioData, duration, audioSource),
  
  deleteRecording: (id: string): Promise<boolean> => 
    ipcRenderer.invoke('delete-recording', id),
  
  getRecordingPath: (filename: string): Promise<string> => 
    ipcRenderer.invoke('get-recording-path', filename),
  
  showSaveDialog: (filename: string): Promise<string | null> => 
    ipcRenderer.invoke('show-save-dialog', filename),
  
  getRecordingData: (filename: string): Promise<ArrayBuffer> => 
    ipcRenderer.invoke('get-recording-data', filename),
  
  getRecordingUrl: (filename: string): Promise<string> => 
    ipcRenderer.invoke('get-recording-url', filename),
  
  startSystemAudioRecording: (): Promise<boolean> => 
    ipcRenderer.invoke('start-system-audio-recording'),
  
  stopSystemAudioRecording: (): Promise<ArrayBuffer | null> => 
    ipcRenderer.invoke('stop-system-audio-recording'),
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);
