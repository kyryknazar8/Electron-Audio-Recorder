import React from 'react';
import { RecorderProps } from '../../../types';
import { useRecording } from '../../../hooks/useRecording';
import { Button, Icon, Card } from '../../ui';
import AudioVisualizer from '../AudioVisualizer';
import RecordingControls from './RecordingControls';
import DeviceSelector from './DeviceSelector';
import ErrorMessage from './ErrorMessage';

const Recorder: React.FC<RecorderProps> = ({ onRecordingSaved }) => {
  console.log('🎙️ Recorder component render');
  const {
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
  } = useRecording();

  // Track saved recordings to prevent duplicate notifications
  const savedRecordingIdsRef = React.useRef<Set<string>>(new Set());

  // Initialize audio permissions and device list on component mount
  React.useEffect(() => {
    checkAudioPermission();
    getAudioDevices();
  }, [checkAudioPermission, getAudioDevices]);

  // Handle new recording saved - prevent duplicate notifications
  React.useEffect(() => {
    if (savedRecording && !savedRecordingIdsRef.current.has(savedRecording.id)) {
      savedRecordingIdsRef.current.add(savedRecording.id);
      onRecordingSaved(savedRecording);
    }
  }, [savedRecording, onRecordingSaved]);

  console.log('🎛️ Rendering RecordingControls with:', { recordingState, duration });

  if (hasPermission === false) {
    return (
      <Card className="recorder-card">
        <div className="recorder-header">
          <h3>🎙️ Audio recording</h3>
        </div>
        <div className="permission-error">
          <div className="error-icon">❌</div>
          <div className="error-content">
            <h4>Microphone access denied</h4>
            <p>To record audio, you need to grant access to the microphone. Please allow access in the browser settings.</p>
            <Button onClick={checkAudioPermission} variant="primary">
              <Icon name="refresh" />
              Try again
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="recorder-card">
      <div className="recorder-header">
        <h3>🎙️ Audio recording</h3>
        <div className="recorder-status">
          <span className={`status-indicator ${recordingState}`}>
            {recordingState === 'idle' && 'Ready to record'}
            {recordingState === 'recording' && '🔴 Recording'}
            {recordingState === 'paused' && '⏸️ Paused'}
          </span>
        </div>
      </div>

      <div className="recorder-content">
        <div className="visualization-container">
          <AudioVisualizer 
            stream={visualizationStream}
            isRecording={recordingState === 'recording'}
            width={280}
            height={80}
          />
        </div>

        <DeviceSelector
          audioDevices={audioDevices}
          selectedDeviceId={selectedDeviceId}
          onDeviceChange={setSelectedDeviceId}
          audioSource={audioSource}
          onSourceChange={setAudioSource}
          systemAudioSupported={systemAudioSupported}
        />

        <RecordingControls
          recordingState={recordingState}
          duration={duration}
          onStart={startRecording}
          onPause={togglePause}
          onStop={stopRecording}
        />

        {showError && error && (
          <ErrorMessage
            message={error}
            type={errorType || 'recording'}
            onClose={hideError}
          />
        )}
      </div>

      <style>{`
        .recorder-card {
          position: relative;
          overflow: hidden;
        }

        .recorder-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .recorder-header h3 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: -0.01em;
        }

        .theme-light .recorder-header h3 {
          color: #1a1a1a;
        }

        .theme-dark .recorder-header h3 {
          color: #ffffff;
        }

        .recorder-status {
          display: flex;
          align-items: center;
        }

        .status-indicator {
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .status-indicator.idle {
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
        }

        .status-indicator.recording {
          background: rgba(220, 53, 69, 0.1);
          color: #dc3545;
          animation: pulse 2s infinite;
        }

        .status-indicator.paused {
          background: rgba(255, 193, 7, 0.1);
          color: #ffc107;
        }

        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }

        .recorder-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .visualization-container {
          display: flex;
          justify-content: center;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .theme-dark .visualization-container {
          background: rgba(255, 255, 255, 0.05);
        }

        .permission-error {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 2rem;
          background: rgba(220, 53, 69, 0.1);
          border: 1px solid rgba(220, 53, 69, 0.2);
          border-radius: 12px;
          margin-top: 1rem;
        }

        .error-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }

        .error-content {
          flex: 1;
        }

        .error-content h4 {
          margin: 0 0 0.5rem 0;
          color: #dc3545;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .error-content p {
          margin: 0 0 1rem 0;
          color: #6c757d;
          line-height: 1.5;
        }

        .theme-dark .error-content p {
          color: rgba(255, 255, 255, 0.7);
        }
      `}</style>
    </Card>
  );
};

export default Recorder;