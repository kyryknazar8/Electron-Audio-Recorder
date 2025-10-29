import React, { useState, useEffect } from 'react';
import Recorder from './components/features/Recorder';
import RecordList from './components/features/RecordList';
import ThemeToggle from './components/features/ThemeToggle';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { RecordingMetadata } from './types';

const AppContent: React.FC = () => {
  const [recordings, setRecordings] = useState<RecordingMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBrowserMode, setIsBrowserMode] = useState(false);
  const { theme } = useTheme();

  // Detect if running in browser mode (for development/testing)
  useEffect(() => {
    const isBrowser = !window.electronAPI || (window as any).electronAPI.getRecordings.toString().includes('Mock:');
    setIsBrowserMode(isBrowser);
    console.log('Working mode:', isBrowser ? 'Browser' : 'Electron');
  }, []);

  useEffect(() => {
    loadRecordings();
  }, []);

  // Load recordings from Electron main process
  const loadRecordings = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await (window as any).electronAPI.getRecordings();
      setRecordings(data);
    } catch (err) {
      setError('Error loading recordings');
      console.error('Error loading recordings:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle new recording saved - prevent duplicates
  const handleRecordingSaved = React.useCallback((newRecording: RecordingMetadata) => {
    setRecordings(prev => {
      const exists = prev.some(recording => recording.id === newRecording.id);
      if (exists) {
        return prev;
      }
      return [newRecording, ...prev];
    });
  }, []);

  const handleRecordingDeleted = (id: string) => {
    setRecordings(prev => prev.filter(recording => recording.id !== id));
  };

  console.log('🎯 App: Rendering Recorder component');

  return (
    <div className={`app theme-${theme}`}>
      <header className="app-header">
        <div className="header-content">
          <div className="header-text">
            <h1>🎙️ Electron Audio Recorder</h1>
            <p>Record audio from microphone and system audio, save locally</p>
            {isBrowserMode && (
              <div className="browser-mode-notice">
                <div className="notice-icon">🌐</div>
                <div className="notice-text">
                  <strong>Browser mode:</strong> Recording works, but files are not saved. 
                  Use Electron version for full functionality.
                </div>
              </div>
            )}
          </div>
          <div className="header-controls">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="recorder-section">
          <Recorder onRecordingSaved={handleRecordingSaved} />
        </div>

        <div className="recordings-section">
          <h2>Recordings list</h2>
          {isLoading ? (
            <div className="loading">Loading...</div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : (
            <RecordList 
              recordings={recordings} 
              onRecordingDeleted={handleRecordingDeleted}
            />
          )}
        </div>
      </main>

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          transition: all 0.3s ease;
        }

        .app {
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        .theme-dark {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        }

        .theme-dark::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }

        .app-header {
          position: relative;
          z-index: 10;
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding: 4rem 2rem 3rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .theme-light .app-header {
          background: rgba(255, 255, 255, 0.25);
          border-bottom-color: rgba(255, 255, 255, 0.2);
        }

        .theme-dark .app-header {
          background: rgba(0, 0, 0, 0.25);
          border-bottom-color: rgba(255, 255, 255, 0.1);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          max-width: 1400px;
          margin: 0 auto;
        }

        .header-text {
          flex: 1;
          text-align: left;
        }

        .header-controls {
          flex-shrink: 0;
          margin-left: 2rem;
        }

        .app-header h1 {
          margin: 0 0 1rem 0;
          font-size: 3.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.02em;
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .app-header p {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 400;
          letter-spacing: -0.01em;
          opacity: 0.9;
        }

        .theme-light .app-header p {
          color: rgba(0, 0, 0, 0.7);
        }

        .theme-dark .app-header p {
          color: rgba(255, 255, 255, 0.8);
        }

        .browser-mode-notice {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: linear-gradient(135deg, rgba(255, 193, 7, 0.15) 0%, rgba(255, 149, 0, 0.15) 100%);
          border: 1px solid rgba(255, 193, 7, 0.3);
          border-radius: 16px;
          padding: 1.5rem 2rem;
          margin: 2rem 0 0;
          max-width: 700px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 8px 32px rgba(255, 193, 7, 0.1);
        }

        .notice-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
        }

        .notice-text {
          font-size: 0.95rem;
          line-height: 1.5;
          font-weight: 500;
          color: #8b4513;
        }

        .notice-text strong {
          color: #d2691e;
          font-weight: 600;
        }

        .app-main {
          position: relative;
          z-index: 5;
          flex: 1;
          padding: 3rem 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        .recorder-section, .recordings-section {
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2.5rem;
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.1),
            0 8px 16px rgba(0, 0, 0, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .theme-light .recorder-section, .theme-light .recordings-section {
          background: rgba(255, 255, 255, 0.4);
          border-color: rgba(255, 255, 255, 0.3);
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.1),
            0 8px 16px rgba(0, 0, 0, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }

        .theme-dark .recorder-section, .theme-dark .recordings-section {
          background: rgba(0, 0, 0, 0.3);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.3),
            0 8px 16px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .recorder-section::before, .recordings-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        }

        .recorder-section:hover, .recordings-section:hover {
          transform: translateY(-2px);
        }

        .theme-light .recorder-section:hover, .theme-light .recordings-section:hover {
          box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.15),
            0 12px 24px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
        }

        .theme-dark .recorder-section:hover, .theme-dark .recordings-section:hover {
          box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.4),
            0 12px 24px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .recordings-section h2 {
          margin-top: 0;
          margin-bottom: 2rem;
          font-size: 1.75rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          text-align: center;
          position: relative;
        }

        .theme-light .recordings-section h2 {
          color: #1a1a1a;
        }

        .theme-dark .recordings-section h2 {
          color: #ffffff;
        }

        .recordings-section h2::after {
          content: '';
          position: absolute;
          bottom: -0.5rem;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 3px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 2px;
        }

        .loading, .error {
          text-align: center;
          font-size: 1.1rem;
          padding: 3rem 2rem;
          font-weight: 500;
          border-radius: 16px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .theme-light .loading {
          color: rgba(0, 0, 0, 0.6);
          background: rgba(255, 255, 255, 0.3);
        }

        .theme-dark .loading {
          color: rgba(255, 255, 255, 0.8);
          background: rgba(0, 0, 0, 0.3);
        }

        .error {
          color: #ff3b30;
          background: rgba(255, 59, 48, 0.1);
          border: 1px solid rgba(255, 59, 48, 0.2);
        }

        @media (max-width: 1024px) {
          .app-main {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 2rem 1.5rem;
          }
          
          .app-header {
            padding: 3rem 1.5rem 2rem;
          }
          
          .app-header h1 {
            font-size: 2.75rem;
          }

          .header-content {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .header-controls {
            margin-left: 0;
            margin-top: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .app-main {
            padding: 1.5rem 1rem;
            gap: 1.5rem;
          }
          
          .app-header {
            padding: 2.5rem 1rem 1.5rem;
          }
          
          .app-header h1 {
            font-size: 2.25rem;
          }

          .recorder-section, .recordings-section {
            padding: 2rem 1.5rem;
            border-radius: 20px;
          }
        }
      `}</style>
    </div>
  );
};

const App: React.FC = () => {
  console.log('App component render');
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
