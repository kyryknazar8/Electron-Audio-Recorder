import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

console.log('index.tsx loading...');

if (typeof global === 'undefined') {
  (window as any).global = window;
  console.log('Added global polyfill');
}

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found');
}

console.log('Root container found:', container);

if (!window.electronAPI) {
  console.log('electronAPI not available - working in browser');
  
  (window as any).electronAPI = {
    getRecordings: async () => {
      console.log('Mock: getRecordings - return empty list');
      return [];
    },
    saveRecording: async (audioData: ArrayBuffer, duration: number, audioSource: 'microphone' | 'system' = 'microphone') => {
      console.log('Mock: saveRecording - file not saved in browser');
      return {
        id: 'mock_' + Date.now(),
        filename: 'mock_recording.webm',
        timestamp: new Date().toISOString(),
        duration,
        size: audioData.byteLength,
        audioSource
      };
    },
    deleteRecording: async (id: string) => {
      console.log('Mock: deleteRecording - operation not supported in browser');
      return false;
    },
    getRecordingPath: async (filename: string) => {
      console.log('Mock: getRecordingPath - operation not supported in browser');
      return '';
    },
    showSaveDialog: async (filename: string) => {
      console.log('Mock: showSaveDialog - operation not supported in browser');
      return null;
    },
    getRecordingData: async (filename: string) => {
      console.log('Mock: getRecordingData - operation not supported in browser');
      return new ArrayBuffer(0);
    },
    getRecordingUrl: async (filename: string) => {
      console.log('Mock: getRecordingUrl - operation not supported in browser');
      const emptyBlob = new Blob([''], { type: 'audio/webm' });
      return URL.createObjectURL(emptyBlob);
    },
    startSystemAudioRecording: async () => {
      console.log('Mock: startSystemAudioRecording - operation not supported in browser');
      return false;
    },
    stopSystemAudioRecording: async () => {
      console.log('Mock: stopSystemAudioRecording - operation not supported in browser');
      return null;
    }
  };
  
  console.log('Mock electronAPI created for browser');
}

console.log('electronAPI available:', Object.keys((window as any).electronAPI));

try {
  console.log('Creating React root...');
  const root = createRoot(container);
  console.log('React root created, rendering App...');
  root.render(<App />);
  console.log('App successfully rendered!');
} catch (error) {
  console.error('Error during React rendering:', error);
  const errorMessage = error instanceof Error ? error.message : 'Unknown error';
  container.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center;">
      <h1>🎙️ Electron Audio Recorder</h1>
      <p style="color: #ff6b6b; font-size: 1.2rem;">React error: ${errorMessage}</p>
      <p>Check console for details</p>
    </div>
  `;
}
