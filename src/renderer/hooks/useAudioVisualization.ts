import { useState, useEffect, useRef, useCallback } from 'react';
import { AUDIO_CONSTANTS } from '../constants';
import { getVolumeDescription } from '../utils';

export const useAudioVisualization = (stream: MediaStream | null, isRecording: boolean, width: number = AUDIO_CONSTANTS.VISUALIZER_DEFAULT_WIDTH, height: number = AUDIO_CONSTANTS.VISUALIZER_DEFAULT_HEIGHT) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [canvasSize, setCanvasSize] = useState({ 
    width: width, 
    height: height 
  });

  useEffect(() => {
    const updateCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const container = canvas.parentElement;
      if (!container) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      if (containerWidth > 0 && containerHeight > 0) {
        const newWidth = Math.min(containerWidth - 40, AUDIO_CONSTANTS.VISUALIZER_DEFAULT_WIDTH);
        const newHeight = Math.min(containerHeight - 40, AUDIO_CONSTANTS.VISUALIZER_DEFAULT_HEIGHT);
        
        setCanvasSize({ width: newWidth, height: newHeight });
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  useEffect(() => {
    if (!stream || !isRecording) return;

    const setupAudioContext = async () => {
      try {
        const audioContext = new (AudioContext || (window as any).webkitAudioContext)();
        const analyser = audioContext.createAnalyser();
        const source = audioContext.createMediaStreamSource(stream);

        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        source.connect(analyser);

        audioContextRef.current = audioContext;
        analyserRef.current = analyser;

        startVisualization();
      } catch (error) {
        console.error('Error setting up audio context:', error);
      }
    };

    setupAudioContext();

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      analyserRef.current = null;
    };
  }, [stream, isRecording]);

  const startVisualization = useCallback(() => {
    if (!analyserRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!isRecording) return;

      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barCount = AUDIO_CONSTANTS.VISUALIZER_BAR_COUNT;
      const barWidth = canvas.width / barCount;
      const maxBarHeight = AUDIO_CONSTANTS.VISUALIZER_MAX_BAR_HEIGHT;

      for (let i = 0; i < barCount; i++) {
        const barIndex = Math.floor((i / barCount) * bufferLength);
        const barHeight = (dataArray[barIndex] / 255) * maxBarHeight;
        
        const x = i * barWidth;
        const y = canvas.height - barHeight;

        const gradient = ctx.createLinearGradient(0, y, 0, canvas.height);
        gradient.addColorStop(0, `hsl(${120 + (barHeight / maxBarHeight) * 60}, 70%, 50%)`);
        gradient.addColorStop(1, `hsl(${120 + (barHeight / maxBarHeight) * 60}, 70%, 30%)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth - 2, barHeight);
      }

      const averageVolume = dataArray.reduce((sum, value) => sum + value, 0) / bufferLength;
      const normalizedVolume = averageVolume / 255;
      setVolumeLevel(normalizedVolume);

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();
  }, [isRecording]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const volumeDescription = getVolumeDescription(volumeLevel);

  return {
    canvasRef,
    canvasSize,
    volumeLevel,
    volumeDescription,
    setCanvasSize
  };
};
