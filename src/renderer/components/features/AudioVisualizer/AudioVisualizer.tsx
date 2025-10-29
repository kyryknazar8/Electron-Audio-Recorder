import React from 'react';
import { AudioVisualizerProps } from '../../../types';
import { useAudioVisualization } from '../../../hooks/useAudioVisualization';
import { Card } from '../../ui';
import './AudioVisualizer.css';

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  stream,
  isRecording,
  width = 280,
  height = 80
}) => {
  const {
    canvasRef,
    canvasSize,
    volumeLevel,
    volumeDescription,
    setCanvasSize
  } = useAudioVisualization(stream, isRecording);

  if (!isRecording) {
    return (
      <Card className="audio-visualizer-inactive">
        <div className="inactive-content">
          <div className="inactive-icon">🎵</div>
          <p>Audio visualization will be shown while recording</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="audio-visualizer">
      <div className="visualizer-header">
        <h4>Audio visualization</h4>
        <div className="volume-info">
          <div 
            className="volume-indicator" 
            style={{ 
              width: `${volumeLevel * 100}%`,
              background: `linear-gradient(90deg, #34c759 0%, #ff9500 50%, #ff3b30 100%)`
            }}
          />
          <span className="volume-text">{volumeDescription}</span>
        </div>
      </div>

      <div className="visualizer-canvas-container">
        <canvas
          ref={canvasRef}
          width={canvasSize.width}
          height={canvasSize.height}
          className="visualizer-canvas"
        />
      </div>
    </Card>
  );
};

export default AudioVisualizer;
