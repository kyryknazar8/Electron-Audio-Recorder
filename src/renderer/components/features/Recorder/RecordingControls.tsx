import React from 'react';
import { RecordingState } from '../../../types';
import { Button, Icon } from '../../ui';
import { formatTime } from '../../../utils';

interface RecordingControlsProps {
  recordingState: RecordingState;
  duration: number;
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
}

const RecordingControls: React.FC<RecordingControlsProps> = ({
  recordingState,
  duration,
  onStart,
  onPause,
  onStop
}) => {
  // Render different control buttons based on recording state
  console.log('🎛️ RecordingControls render:', { recordingState, duration });
  return (
    <>
      <div className="recording-controls">
        <div className="timer">
          <Icon name="refresh" size="sm" />
          <span>{formatTime(duration)}</span>
        </div>

        <div className="control-buttons">
          {recordingState === 'idle' && (
            <Button
              onClick={onStart}
              variant="primary"
              size="lg"
              className="record-button"
            >
              <Icon name="record" size="md" />
              Start recording
            </Button>
          )}

          {recordingState === 'recording' && (
            <>
              <Button
                onClick={onPause}
                variant="secondary"
                size="lg"
                className="pause-button"
              >
                <Icon name="pause" size="md" />
                Pause
              </Button>
              <Button
                onClick={onStop}
                variant="danger"
                size="lg"
                className="stop-button"
              >
                <Icon name="stop" size="md" />
                Stop
              </Button>
            </>
          )}

          {recordingState === 'paused' && (
            <>
              <Button
                onClick={onPause}
                variant="success"
                size="lg"
                className="resume-button"
              >
                <Icon name="play" size="md" />
                Continue
              </Button>
              <Button
                onClick={onStop}
                variant="danger"
                size="lg"
                className="stop-button"
              >
                <Icon name="stop" size="md" />
                Stop
              </Button>
            </>
          )}
        </div>
      </div>

      <style>{`
        .recording-controls {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          margin-top: 2rem;
        }

        .timer {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          font-family: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
          font-size: 1.5rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: rgba(0, 0, 0, 0.8);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          min-width: 120px;
          justify-content: center;
        }

        .theme-dark .timer {
          background: rgba(0, 0, 0, 0.3);
          border-color: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.9);
        }

        .control-buttons {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .record-button {
          background: linear-gradient(135deg, #ff3b30 0%, #d70015 100%);
          animation: pulse 2s infinite;
        }

        .record-button:hover {
          background: linear-gradient(135deg, #e6342a 0%, #c10013 100%);
          animation: none;
        }

        .pause-button {
          background: linear-gradient(135deg, #ff9500 0%, #ff6b00 100%);
        }

        .pause-button:hover {
          background: linear-gradient(135deg, #e6850e 0%, #e55a00 100%);
        }

        .resume-button {
          background: linear-gradient(135deg, #34c759 0%, #30d158 100%);
        }

        .resume-button:hover {
          background: linear-gradient(135deg, #2fb350 0%, #2bc54e 100%);
        }

        .stop-button {
          background: linear-gradient(135deg, #8e8e93 0%, #6d6d70 100%);
        }

        .stop-button:hover {
          background: linear-gradient(135deg, #7e7e83 0%, #5d5d60 100%);
        }

        @media (max-width: 768px) {
          .recording-controls {
            gap: 1.5rem;
          }

          .timer {
            padding: 0.875rem 1.5rem;
            font-size: 1.25rem;
            min-width: 100px;
          }

          .control-buttons {
            flex-direction: column;
            gap: 0.75rem;
            width: 100%;
          }

          .control-buttons :global(.button) {
            width: 100%;
            max-width: 200px;
          }
        }
      `}</style>
    </>
  );
};

export default RecordingControls;
