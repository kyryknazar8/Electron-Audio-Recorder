export const AUDIO_CONSTANTS = {
  MIME_TYPE: 'audio/webm;codecs=opus',
  FILE_EXTENSION: '.webm',
  AUDIO_BITS_PER_SECOND: 128000,
  VIDEO_BITS_PER_SECOND: 2500000,
  
  TIMER_INTERVAL: 100, // ms
  ERROR_DISPLAY_DURATION: 5000, // ms
  
  VISUALIZER_DEFAULT_WIDTH: 280,
  VISUALIZER_DEFAULT_HEIGHT: 80,
  VISUALIZER_BAR_COUNT: 32,
  VISUALIZER_MAX_BAR_HEIGHT: 60,
  
  VOLUME_LEVELS: {
    SILENT: 0.1,
    QUIET: 0.3,
    MODERATE: 0.5,
    LOUD: 0.7,
    VERY_LOUD: 0.9,
    MAXIMUM: 1.0
  }
} as const;

export const THEME_CONSTANTS = {
  STORAGE_KEY: 'audio-recorder-theme',
  COLORS: {
    LIGHT: {
      PRIMARY: '#667eea',
      SECONDARY: '#764ba2',
      BACKGROUND: '#f5f7fa',
      SURFACE: 'rgba(255, 255, 255, 0.4)',
      TEXT: '#1a1a1a',
      TEXT_SECONDARY: 'rgba(0, 0, 0, 0.6)',
      BORDER: 'rgba(255, 255, 255, 0.3)',
      SHADOW: 'rgba(0, 0, 0, 0.1)'
    },
    DARK: {
      PRIMARY: '#667eea',
      SECONDARY: '#764ba2',
      BACKGROUND: '#1a1a1a',
      SURFACE: 'rgba(0, 0, 0, 0.3)',
      TEXT: '#ffffff',
      TEXT_SECONDARY: 'rgba(255, 255, 255, 0.7)',
      BORDER: 'rgba(255, 255, 255, 0.1)',
      SHADOW: 'rgba(0, 0, 0, 0.3)'
    }
  }
} as const;

export const ERROR_MESSAGES = {
  PERMISSION: {
    DENIED: 'Microphone access denied. Allow access in browser settings.',
    NOT_FOUND: 'Microphone not found. Check device connection.',
    NOT_ALLOWED: 'Microphone access not allowed. Refresh page and try again.'
  },
  DEVICE: {
    NOT_FOUND: 'Audio device not found.',
    ACCESS_DENIED: 'Audio device access denied.',
    BUSY: 'Audio device busy.'
  },
  RECORDING: {
    START_FAILED: 'Failed to start recording. Try again.',
    STOP_FAILED: 'Failed to stop recording.',
    SAVE_FAILED: 'Failed to save recording. Check file system access.',
    CORRUPTED: 'Recording corrupted or cannot be played.'
  },
  SYSTEM: {
    AUDIO_NOT_SUPPORTED: 'System audio not supported in this browser.',
    SCREEN_SHARE_FAILED: 'Failed to capture system audio.',
    PERMISSION_DENIED: 'System audio access denied.'
  },
  NETWORK: {
    CONNECTION_FAILED: 'Network connection failed.',
    TIMEOUT: 'Timeout.',
    SERVER_ERROR: 'Server error.'
  },
  PLAYBACK: {
    FILE_NOT_FOUND: 'Recording file not found.',
    CORRUPTED_FILE: 'Recording file corrupted.',
    UNSUPPORTED_FORMAT: 'Recording file format not supported.',
    PLAYBACK_FAILED: 'Failed to play recording.'
  }
} as const;

export const UI_CONSTANTS = {
  ANIMATION: {
    DURATION: 300,
    EASING: 'cubic-bezier(0.4, 0, 0.2, 1)',
    DELAY: 100
  },
  SPACING: {
    XS: '0.25rem',
    SM: '0.5rem',
    MD: '1rem',
    LG: '1.5rem',
    XL: '2rem',
    XXL: '3rem'
  },
  BORDER_RADIUS: {
    SM: '8px',
    MD: '12px',
    LG: '16px',
    XL: '20px',
    XXL: '24px'
  },
  SHADOWS: {
    SM: '0 2px 4px rgba(0, 0, 0, 0.1)',
    MD: '0 4px 8px rgba(0, 0, 0, 0.1)',
    LG: '0 8px 16px rgba(0, 0, 0, 0.1)',
    XL: '0 12px 24px rgba(0, 0, 0, 0.15)',
    XXL: '0 20px 40px rgba(0, 0, 0, 0.2)'
  }
} as const;
