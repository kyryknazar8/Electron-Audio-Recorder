import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

interface RecordingMetadata {
  id: string;
  filename: string;
  timestamp: string;
  duration: number;
  size: number;
  audioSource: 'microphone' | 'system';
}

const RECORDINGS_DIR = path.join(__dirname, '../../assets/recordings');
const METADATA_FILE = path.join(RECORDINGS_DIR, 'recordings.json');

// Ensure recordings directory exists
function ensureRecordingsDir(): void {
  if (!fs.existsSync(RECORDINGS_DIR)) {
    fs.mkdirSync(RECORDINGS_DIR, { recursive: true });
  }
}

// Load recordings metadata from JSON file
function loadRecordings(): RecordingMetadata[] {
  try {
    if (fs.existsSync(METADATA_FILE)) {
      const data = fs.readFileSync(METADATA_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading metadata:', error);
  }
  return [];
}

// Save recordings metadata to JSON file
function saveRecordings(recordings: RecordingMetadata[]): void {
  try {
    fs.writeFileSync(METADATA_FILE, JSON.stringify(recordings, null, 2));
  } catch (error) {
    console.error('Error saving metadata:', error);
  }
}

// Create main application window
function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload/preload.js'),
    },
    titleBarStyle: 'default',
    show: false,
  });

  console.log('Loading from development server...');
  mainWindow.loadURL('http://localhost:8080/');
  mainWindow.webContents.openDevTools();

  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('Loading error:', errorCode, errorDescription, validatedURL);
  });

  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Page successfully loaded');
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });
}

// IPC handler: Get all recordings metadata
ipcMain.handle('get-recordings', async (): Promise<RecordingMetadata[]> => {
  return loadRecordings();
});

// IPC handler: Save new recording with metadata
ipcMain.handle('save-recording', async (_, audioData: ArrayBuffer, duration: number, audioSource: 'microphone' | 'system' = 'microphone'): Promise<RecordingMetadata> => {
  ensureRecordingsDir();
  
  const id = uuidv4();
  const filename = `recording_${id}.webm`;
  const filePath = path.join(RECORDINGS_DIR, filename);
  
  try {
    const buffer = Buffer.from(audioData);
    
    fs.writeFileSync(filePath, buffer);
    
    const metadata: RecordingMetadata = {
      id,
      filename,
      timestamp: new Date().toISOString(),
      duration,
      size: buffer.length,
      audioSource,
    };
    
    const recordings = loadRecordings();
    recordings.push(metadata);
    saveRecordings(recordings);
    
    return metadata;
  } catch (error) {
    console.error('Error saving recording:', error);
    throw error;
  }
});

ipcMain.handle('delete-recording', async (_, id: string): Promise<boolean> => {
  try {
    const recordings = loadRecordings();
    const recordingIndex = recordings.findIndex(r => r.id === id);
    
    if (recordingIndex === -1) {
      return false;
    }
    
    const recording = recordings[recordingIndex];
    const filePath = path.join(RECORDINGS_DIR, recording.filename);
    
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    
    recordings.splice(recordingIndex, 1);
    saveRecordings(recordings);
    
    return true;
  } catch (error) {
    console.error('Error deleting recording:', error);
    return false;
  }
});

ipcMain.handle('get-recording-path', async (_, filename: string): Promise<string> => {
  return path.join(RECORDINGS_DIR, filename);
});

ipcMain.handle('show-save-dialog', async (_, filename: string): Promise<string | null> => {
  const result = await dialog.showSaveDialog({
    title: 'Save audio recording',
    defaultPath: filename,
    filters: [
      { name: 'Audio Files', extensions: ['webm', 'wav', 'mp3'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  
  return result.canceled ? null : result.filePath || null;
});

ipcMain.handle('get-recording-data', async (_, filename: string): Promise<ArrayBuffer> => {
  const filePath = path.join(RECORDINGS_DIR, filename);
  
  if (!fs.existsSync(filePath)) {
    throw new Error('Recording file not found');
  }
  
  const buffer = fs.readFileSync(filePath);
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
});

ipcMain.handle('start-system-audio-recording', async (): Promise<boolean> => {
  try {
    console.log('Starting system audio recording through Node.js...');
    
    return false;
  } catch (error) {
    console.error('Error starting system recording:', error);
    return false;
  }
});

ipcMain.handle('stop-system-audio-recording', async (): Promise<ArrayBuffer | null> => {
  try {
    console.log('Stopping system audio recording...');
    return null;
  } catch (error) {
    console.error('Error stopping system recording:', error);
    return null;
  }
});

ipcMain.handle('get-recording-url', async (event, filename: string) => {
  try {
    const filePath = path.join(RECORDINGS_DIR, filename);
    
    if (!fs.existsSync(filePath)) {
      throw new Error(`File ${filename} not found`);
    }
    
    return `file://${filePath}`;
  } catch (error) {
    console.error('Error getting recording URL:', error);
    throw error;
  }
});

app.whenReady().then(() => {
  createWindow();
  
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ensureRecordingsDir();
