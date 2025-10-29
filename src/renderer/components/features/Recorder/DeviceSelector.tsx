import React from 'react';
import { AudioSource } from '../../../types';
import { Button, Icon } from '../../ui';

interface DeviceSelectorProps {
  audioDevices: MediaDeviceInfo[];
  selectedDeviceId: string;
  onDeviceChange: (deviceId: string) => void;
  audioSource: AudioSource;
  onSourceChange: (source: AudioSource) => void;
  systemAudioSupported: boolean;
}

const DeviceSelector: React.FC<DeviceSelectorProps> = ({
  audioDevices,
  selectedDeviceId,
  onDeviceChange,
  audioSource,
  onSourceChange,
  systemAudioSupported
}) => {
  // Render audio source selection and device picker
  return (
    <>
      <div className="device-selector">
        <div className="source-selection">
          <h4>Audio source</h4>
          <div className="source-options">
            <button
              className={`source-option ${audioSource === 'microphone' ? 'active' : ''}`}
              onClick={() => onSourceChange('microphone')}
            >
              <Icon name="microphone" size="sm" />
              <span>Microphone</span>
            </button>
            
            {systemAudioSupported && (
              <button
                className={`source-option ${audioSource === 'system' ? 'active' : ''}`}
                onClick={() => onSourceChange('system')}
              >
                <Icon name="speaker" size="sm" />
                <span>System audio</span>
              </button>
            )}
          </div>
        </div>

        {audioSource === 'microphone' && audioDevices.length > 0 && (
          <div className="device-selection">
            <h4>Audio device</h4>
            <select
              className="device-select"
              value={selectedDeviceId}
              onChange={(e) => onDeviceChange(e.target.value)}
            >
              {audioDevices.map((device) => (
                <option key={device.deviceId} value={device.deviceId}>
                  {device.label || `Microphone ${device.deviceId.slice(0, 8)}`}
                </option>
              ))}
            </select>
          </div>
        )}

        {audioSource === 'system' && !systemAudioSupported && (
          <div className="unsupported-notice">
            <Icon name="settings" size="sm" />
            <span>System audio is not supported in this browser</span>
          </div>
        )}
      </div>

      <style>{`
        .device-selector {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .source-selection h4,
        .device-selection h4 {
          margin-bottom: 0.75rem;
          font-size: 1rem;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.8);
        }

        .theme-dark .source-selection h4,
        .theme-dark .device-selection h4 {
          color: rgba(255, 255, 255, 0.9);
        }

        .source-options {
          display: flex;
          gap: 0.75rem;
        }

        .source-option {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          color: rgba(0, 0, 0, 0.7);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          flex: 1;
          justify-content: center;
        }

        .source-option:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-1px);
        }

        .source-option.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: #667eea;
          color: white;
          box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
        }

        .source-option.active:hover {
          background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
          transform: translateY(-1px);
        }

        .theme-dark .source-option {
          background: rgba(0, 0, 0, 0.3);
          border-color: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.8);
        }

        .theme-dark .source-option:hover {
          background: rgba(0, 0, 0, 0.4);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .device-select {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          color: rgba(0, 0, 0, 0.8);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .device-select:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .device-select:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .theme-dark .device-select {
          background: rgba(0, 0, 0, 0.3);
          border-color: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.9);
        }

        .theme-dark .device-select:hover {
          background: rgba(0, 0, 0, 0.4);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .theme-dark .device-select:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
        }

        .unsupported-notice {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(255, 193, 7, 0.1);
          border: 1px solid rgba(255, 193, 7, 0.3);
          border-radius: 12px;
          color: #8b4513;
          font-size: 0.9rem;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .source-options {
            flex-direction: column;
            gap: 0.5rem;
          }

          .source-option {
            padding: 0.625rem 0.875rem;
            font-size: 0.85rem;
          }
        }
      `}</style>
    </>
  );
};

export default DeviceSelector;
