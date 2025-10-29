# 🎙️ Electron Audio Recorder

A modern desktop application for recording audio from microphone and system audio, built with Electron, React, and TypeScript. Features a beautiful Apple-style interface with real-time audio visualization and comprehensive recording management.

## ✨ Features

- **Dual Audio Sources**: Record from microphone or system audio
- **Real-time Visualization**: Beautiful audio waveform display during recording
- **Device Selection**: Choose from available audio input devices
- **Recording Controls**: Start, pause, resume, and stop recordings
- **Local Storage**: All recordings saved locally with metadata
- **Playback Support**: Play saved recordings with progress tracking
- **Modern UI**: Apple-inspired design with dark/light theme support
- **Cross-platform**: Works on Windows, macOS, and Linux

## ✅ Testing

This application has been tested and verified on **macOS**. All features including microphone recording, system audio capture, playback, and file management have been confirmed to work correctly on macOS platforms.

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd electron-audio-recorder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Run Electron application** (in a new terminal)
   ```bash
   npm run electron
   ```

### Available Scripts

- `npm run dev` - Start webpack development server
- `npm run electron` - Launch Electron application
- `npm run build` - Build production version
- `npm run build:electron` - Build Electron application

## 🏗️ Architecture Overview

### Project Structure

```
electron-audio-recorder/
├── src/
│   ├── main/                 # Electron main process
│   │   ├── main.ts          # Window management & IPC handlers
│   │   └── preload/
│   │       └── preload.ts   # Secure bridge between main & renderer
│   ├── renderer/            # React frontend
│   │   ├── components/      # UI components
│   │   │   ├── features/   # Feature-specific components
│   │   │   └── ui/         # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── contexts/       # React contexts (theme, etc.)
│   │   ├── types/          # TypeScript type definitions
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # Global CSS styles
│   └── assets/
│       └── recordings/     # Saved audio files
├── webpack.config.js        # Webpack configuration
├── tsconfig.json           # TypeScript configuration
└── package.json           # Dependencies & scripts
```

### Core Components

#### Main Process (`src/main/main.ts`)
- **Window Management**: Creates and manages the main application window
- **IPC Handlers**: Handles communication between main and renderer processes
- **File System Operations**: Manages recording files and metadata
- **Security**: Implements secure context isolation

#### Renderer Process (`src/renderer/`)
- **React Components**: Modular UI components with TypeScript
- **Custom Hooks**: 
  - `useRecording`: Manages recording state and MediaRecorder API
  - `usePlayback`: Handles audio playback functionality
  - `useAudioVisualization`: Real-time audio visualization
- **Context Providers**: Theme management and global state

#### Key Features Implementation

**Audio Recording**:
- Uses MediaRecorder API for microphone recording
- Uses `getDisplayMedia()` for system audio capture
- Implements pause/resume functionality
- Real-time duration tracking

**Audio Visualization**:
- Web Audio API with AnalyserNode
- Canvas-based waveform rendering
- Smooth animations with requestAnimationFrame

**File Management**:
- Electron IPC for secure file operations
- JSON metadata storage for recordings
- Unique UUID-based file naming

## 🎨 Design Decisions & Compromises

### UI/UX Design

**Apple-Style Interface**:
- Clean, minimalist design inspired by macOS applications
- Subtle shadows and blur effects (`backdrop-filter`)
- Consistent spacing and typography
- Smooth transitions and animations

**Color Scheme**:
- Light theme: Clean whites with subtle grays
- Dark theme: Deep blacks with accent colors
- High contrast for accessibility
- Consistent color palette across components

### Technical Decisions

**Security Architecture**:
- `contextIsolation: true` - Prevents direct access to Node.js APIs
- `nodeIntegration: false` - Disables Node.js in renderer process
- Preload script as secure bridge - Only exposes necessary APIs

**State Management**:
- React hooks for local state management
- Context API for global state (theme)
- Custom hooks for complex logic encapsulation

**Audio Processing**:
- WebM format for better compression and browser support
- Real-time visualization without affecting recording quality
- Efficient memory management for long recordings

### Performance Optimizations

**Bundle Optimization**:
- Webpack code splitting for faster loading
- Tree shaking to reduce bundle size
- Hot module replacement for development

**Audio Performance**:
- Efficient canvas rendering for visualization
- Debounced state updates to prevent excessive re-renders
- Memory cleanup for audio streams and recorders

## ⚠️ Known Limitations

### Browser Compatibility
- System audio recording requires modern browsers with `getDisplayMedia()` support
- Some older browsers may not support WebM format
- Audio visualization performance varies by browser

### Platform-Specific Issues
- **macOS**: Tested and verified on macOS. May require additional permissions for system audio (granted during first use)
- **Windows**: Some audio drivers may not support system audio capture
- **Linux**: PulseAudio configuration may affect audio device detection

### Technical Limitations
- Maximum recording duration limited by available disk space
- Large recordings may impact application performance
- No built-in audio editing capabilities
- Limited to single audio source per recording

## 🔮 Potential Improvements

### Feature Enhancements
- **Audio Editing**: Basic trim and cut functionality
- **Export Options**: Multiple audio format support (MP3, WAV, etc.)
- **Cloud Sync**: Integration with cloud storage services
- **Batch Operations**: Multiple recording management
- **Audio Effects**: Basic filters and enhancements

### Technical Improvements
- **Database Integration**: Replace JSON with proper database
- **Streaming Support**: Real-time audio streaming capabilities
- **Plugin System**: Extensible architecture for custom features
- **Performance**: Web Workers for audio processing
- **Testing**: Comprehensive unit and integration tests

### UI/UX Enhancements
- **Keyboard Shortcuts**: Hotkeys for recording controls
- **Drag & Drop**: File import/export functionality
- **Customizable Themes**: User-defined color schemes
- **Accessibility**: Enhanced screen reader support
- **Mobile Support**: Responsive design for tablets



