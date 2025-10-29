import React from 'react';
import { ErrorType } from '../../../types';
import { Icon } from '../../ui';

interface ErrorMessageProps {
  message: string;
  type: ErrorType | null;
  onClose: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, type, onClose }) => {
  // Get appropriate icon based on error type
  const getErrorIcon = (errorType: ErrorType | null) => {
    switch (errorType) {
      case 'permission':
        return 'settings';
      case 'device':
        return 'microphone';
      case 'recording':
        return 'record';
      case 'system':
        return 'speaker';
      case 'network':
        return 'refresh';
      default:
        return 'close';
    }
  };

  // Get appropriate color based on error type
  const getErrorColor = (errorType: ErrorType | null) => {
    switch (errorType) {
      case 'permission':
        return '#ff9500';
      case 'device':
        return '#ff3b30';
      case 'recording':
        return '#ff3b30';
      case 'system':
        return '#007aff';
      case 'network':
        return '#34c759';
      default:
        return '#8e8e93';
    }
  };

  return (
    <>
      <div className="error-message">
        <div className="error-content">
          <div className="error-icon">
            <Icon name={getErrorIcon(type)} size="sm" />
          </div>
          <div className="error-text">
            <div className="error-title">Error</div>
            <div className="error-description">{message}</div>
          </div>
          <button onClick={onClose} className="error-close" title="Close">
            <Icon name="close" size="sm" />
          </button>
        </div>
      </div>

      <style>{`
        .error-message {
          margin-top: 1.5rem;
          animation: slideInRight 0.3s ease-out;
        }

        .error-content {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.25rem;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid ${getErrorColor(type)};
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .theme-dark .error-content {
          background: rgba(0, 0, 0, 0.8);
          border-color: ${getErrorColor(type)};
        }

        .error-icon {
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${getErrorColor(type)};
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

export default ErrorMessage;
