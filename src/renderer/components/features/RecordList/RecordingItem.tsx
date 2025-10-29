import React from 'react';
import { RecordingMetadata } from '../../../types';
import { Button, Icon } from '../../ui';
import { formatTime, formatFileSize } from '../../../utils';
import dayjs from 'dayjs';

interface RecordingItemProps {
  recording: RecordingMetadata;
  isPlaying: boolean;
  isCurrentPlaying: boolean;
  playbackProgress: number;
  currentTime: string;
  duration: string;
  onPlay: () => void;
  onStop: () => void;
  onDelete: () => void;
  onDownload: () => void;
}

const RecordingItem: React.FC<RecordingItemProps> = ({
  recording,
  isPlaying,
  isCurrentPlaying,
  playbackProgress,
  currentTime,
  duration,
  onPlay,
  onStop,
  onDelete,
  onDownload
}) => {
  return (
    <>
      <div className="recording-item">
        <div className="recording-info">
          <div className="recording-header">
            <h4 className="recording-title">
              {dayjs(recording.timestamp).format('DD.MM.YYYY HH:mm')}
            </h4>
            <div className="recording-source">
              <Icon 
                name={recording.audioSource === 'microphone' ? 'microphone' : 'speaker'} 
                size="sm" 
              />
              <span>{recording.audioSource === 'microphone' ? 'Microphone' : 'System audio'}</span>
            </div>
          </div>

          <div className="recording-meta">
            <div className="meta-item">
              <Icon name="refresh" size="sm" />
              <span>{formatTime(recording.duration)}</span>
            </div>
            <div className="meta-item">
              <Icon name="download" size="sm" />
              <span>{formatFileSize(recording.size)}</span>
            </div>
          </div>

          {isCurrentPlaying && (
            <div className="playback-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${playbackProgress}%` }}
                />
              </div>
              <div className="progress-info">
                <span>{currentTime}</span>
                <span>{duration}</span>
              </div>
            </div>
          )}
        </div>

        <div className="recording-actions">
          {isPlaying ? (
            <Button onClick={onStop} variant="secondary" size="sm">
              <Icon name="stop" size="sm" />
              Stop
            </Button>
          ) : (
            <Button onClick={onPlay} variant="primary" size="sm">
              <Icon name="play" size="sm" />
              Play
            </Button>
          )}
          
          <Button onClick={onDownload} variant="secondary" size="sm">
            <Icon name="download" size="sm" />
          </Button>
          
          <Button onClick={onDelete} variant="danger" size="sm">
            <Icon name="delete" size="sm" />
          </Button>
        </div>
      </div>

      <style>{`
        .recording-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
          min-height: 120px;
        }

        .recording-item:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .theme-dark .recording-item {
          background: rgba(0, 0, 0, 0.2);
          border-color: rgba(255, 255, 255, 0.05);
        }

        .theme-dark .recording-item:hover {
          background: rgba(0, 0, 0, 0.3);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .recording-info {
          flex: 1;
          min-width: 0;
        }

        .recording-header {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .recording-title {
          margin: 0;
          font-size: 1.125rem;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.8);
          letter-spacing: -0.01em;
        }

        .theme-dark .recording-title {
          color: rgba(255, 255, 255, 0.9);
        }

        .recording-source {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: rgba(0, 0, 0, 0.6);
          font-weight: 500;
        }

        .theme-dark .recording-source {
          color: rgba(255, 255, 255, 0.7);
        }

        .recording-meta {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1rem;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: rgba(0, 0, 0, 0.6);
          font-weight: 500;
        }

        .theme-dark .meta-item {
          color: rgba(255, 255, 255, 0.7);
        }

        .playback-progress {
          margin-top: 1rem;
        }

        .progress-bar {
          width: 100%;
          height: 4px;
          background: rgba(0, 0, 0, 0.1);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .theme-dark .progress-bar {
          background: rgba(255, 255, 255, 0.2);
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          border-radius: 2px;
          transition: width 0.1s ease;
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: rgba(0, 0, 0, 0.6);
          font-weight: 500;
        }

        .theme-dark .progress-info {
          color: rgba(255, 255, 255, 0.7);
        }

        .recording-actions {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          flex-shrink: 0;
          margin-left: 1rem;
          min-width: 200px;
        }

        @media (max-width: 768px) {
          .recording-item {
            flex-direction: column;
            gap: 1rem;
            padding: 1.25rem;
            min-height: auto;
          }

          .recording-header {
            flex-direction: column;
            gap: 0.5rem;
            align-items: flex-start;
          }

          .recording-meta {
            gap: 1rem;
          }

          .recording-actions {
            width: 100%;
            justify-content: space-between;
            margin-left: 0;
            min-width: auto;
          }

          .recording-actions :global(.button) {
            flex: 1;
            max-width: 80px;
          }
        }
      `}</style>
    </>
  );
};

export default RecordingItem;
