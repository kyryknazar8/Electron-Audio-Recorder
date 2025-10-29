import React from 'react';
import { Icon } from '../../ui';

interface PlaybackErrorProps {
  message: string;
  onClose: () => void;
}

const PlaybackError: React.FC<PlaybackErrorProps> = ({ message, onClose }) => {
  return (
    <>
      <div className="playback-error-message">
        <div className="error-content">
          <div className="error-icon">
            <Icon name="speaker" size="sm" />
          </div>
          <div className="error-text">
            <div className="error-title">Playback error</div>
            <div className="error-description">{message}</div>
          </div>
          <button onClick={onClose} className="error-close" title="Close">
            <Icon name="close" size="sm" />
          </button>
        </div>
      </div>

      <style>{`
        .playback-error-message {
          margin-top: 1.5rem;
          animation: slideInDown 0.3s ease-out;
        }

        .error-content {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.25rem;
          background: rgba(255, 59, 48, 0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 59, 48, 0.3);
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(255, 59, 48, 0.1);
        }

        .theme-dark .error-content {
          background: rgba(255, 59, 48, 0.15);
          border-color: rgba(255, 59, 48, 0.4);
        }

        .error-icon {
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ff3b30;
        }

        .error-text {
          flex: 1;
          min-width: 0;
        }

        .error-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
          color: rgba(0, 0, 0, 0.9);
        }

        .theme-dark .error-title {
          color: rgba(255, 255, 255, 0.9);
        }

        .error-description {
          font-size: 0.9rem;
          line-height: 1.4;
          color: rgba(0, 0, 0, 0.7);
        }

        .theme-dark .error-description {
          color: rgba(255, 255, 255, 0.7);
        }

        .error-close {
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          border-radius: 6px;
          color: rgba(0, 0, 0, 0.5);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .error-close:hover {
          background: rgba(0, 0, 0, 0.1);
          color: rgba(0, 0, 0, 0.7);
        }

        .theme-dark .error-close {
          color: rgba(255, 255, 255, 0.5);
        }

        .theme-dark .error-close:hover {
          background: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.7);
        }

        @media (max-width: 768px) {
          .error-content {
            padding: 1rem;
            gap: 0.75rem;
          }

          .error-title {
            font-size: 0.9rem;
          }

          .error-description {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </>
  );
};

export default PlaybackError;
