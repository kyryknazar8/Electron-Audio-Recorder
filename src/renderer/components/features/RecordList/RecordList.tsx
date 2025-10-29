import React from 'react';
import { RecordListProps } from '../../../types';
import { usePlayback } from '../../../hooks/usePlayback';
import { Button, Icon, Card } from '../../ui';
import RecordingItem from './RecordingItem';
import EmptyState from './EmptyState';
import PlaybackError from './PlaybackError';
import dayjs from 'dayjs';

const RecordList: React.FC<RecordListProps> = ({ recordings, onRecordingDeleted }) => {
  const {
    playingId,
    currentTime,
    duration,
    playbackError,
    showPlaybackError,
    playRecording,
    stopPlayback,
    isPlaying,
    getPlaybackProgress,
    formattedCurrentTime,
    formattedDuration,
    showPlaybackErrorMessage,
    hidePlaybackError
  } = usePlayback();

  const handleDeleteRecording = async (id: string) => {
    try {
      await (window as any).electronAPI.deleteRecording(id);
      onRecordingDeleted(id);
    } catch (error) {
      console.error('Error deleting recording:', error);
      showPlaybackErrorMessage('Не вдалося видалити запис');
    }
  };

  const handleDownloadRecording = async (recording: any) => {
    try {
      const audioData = await (window as any).electronAPI.getRecordingData(recording.filename);
      const audioBlob = new Blob([audioData], { type: 'audio/webm' });
      const blobUrl = URL.createObjectURL(audioBlob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = recording.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Error downloading recording:', error);
      showPlaybackErrorMessage('Unable to download recording');
    }
  };

  if (recordings.length === 0) {
    return <EmptyState />;
  }

  return (
    <Card className="record-list">
      <div className="list-header">
        <h3>Recordings list</h3>
        <span>Total recordings: {recordings.length}</span>
      </div>

      <div className="recordings-container">
        {recordings.map((recording) => (
          <RecordingItem
            key={recording.id}
            recording={recording}
            isPlaying={isPlaying(recording.id)}
            isCurrentPlaying={playingId === recording.id}
            playbackProgress={playingId === recording.id ? getPlaybackProgress() : 0}
            currentTime={playingId === recording.id ? formattedCurrentTime : ''}
            duration={playingId === recording.id ? formattedDuration : ''}
            onPlay={() => playRecording(recording)}
            onStop={stopPlayback}
            onDelete={() => handleDeleteRecording(recording.id)}
            onDownload={() => handleDownloadRecording(recording)}
          />
        ))}
      </div>

      {showPlaybackError && playbackError && (
        <PlaybackError
          message={playbackError}
          onClose={hidePlaybackError}
        />
      )}
      
      <style>{`
        .record-list {
          padding: 2rem;
        }

        .list-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .theme-dark .list-header {
          border-bottom-color: rgba(255, 255, 255, 0.1);
        }

        .list-header h3 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
          color: rgba(0, 0, 0, 0.8);
          letter-spacing: -0.02em;
        }

        .theme-dark .list-header h3 {
          color: rgba(255, 255, 255, 0.9);
        }

        .list-header span {
          font-size: 0.9rem;
          color: rgba(0, 0, 0, 0.6);
          font-weight: 500;
        }

        .theme-dark .list-header span {
          color: rgba(255, 255, 255, 0.7);
        }

        .recordings-container {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        @media (max-width: 768px) {
          .record-list {
            padding: 1.5rem;
          }

          .list-header {
            flex-direction: column;
            gap: 0.5rem;
            align-items: flex-start;
          }
        }
      `}</style>
    </Card>
  );
};

export default RecordList;
