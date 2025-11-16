import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PlayIcon, PauseIcon, VolumeUpIcon, VolumeOffIcon, FullScreenIcon, ExitFullScreenIcon } from './icons';

interface CustomVideoPlayerProps {
  src: string;
  title: string;
}

const CustomVideoPlayer: React.FC<CustomVideoPlayerProps> = ({ src, title }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLInputElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const controlsTimeoutRef = useRef<number | null>(null);

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleShowControls = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = window.setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  }, [isPlaying]);

  const togglePlayPause = useCallback(() => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, []);

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newTime = Number(e.target.value);
      videoRef.current.currentTime = newTime;
      setProgress(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newVolume = Number(e.target.value);
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
      if (newVolume > 0) {
        videoRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };
  
  const toggleMute = useCallback(() => {
      if(videoRef.current) {
          const newMutedState = !videoRef.current.muted;
          videoRef.current.muted = newMutedState;
          setIsMuted(newMutedState);
          if(!newMutedState && volume === 0) {
              setVolume(0.5);
              videoRef.current.volume = 0.5;
          }
      }
  }, [volume]);

  const toggleFullScreen = useCallback(() => {
    if (!document.fullscreenElement) {
      playerContainerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);
  
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updatePlayingState = () => setIsPlaying(!video.paused);
    const updateTime = () => setProgress(video.currentTime);
    const updateDuration = () => setDuration(video.duration);
    
    video.addEventListener('play', updatePlayingState);
    video.addEventListener('pause', updatePlayingState);
    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    
    return () => {
      video.removeEventListener('play', updatePlayingState);
      video.removeEventListener('pause', updatePlayingState);
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);
  
  useEffect(() => {
      const handleFullScreenChange = () => {
          setIsFullScreen(!!document.fullscreenElement);
      };
      document.addEventListener('fullscreenchange', handleFullScreenChange);
      return () => {
          document.removeEventListener('fullscreenchange', handleFullScreenChange);
      };
  }, []);

  useEffect(() => {
    if(progressRef.current && duration > 0){
        const backgroundSize = (progress / duration) * 100;
        progressRef.current.style.backgroundSize = `${backgroundSize}% 100%`;
    }
  }, [progress, duration]);

  const controlsVisible = showControls || !isPlaying;

  return (
    <div 
        ref={playerContainerRef} 
        className="relative w-full h-full bg-black flex items-center justify-center"
        onMouseMove={handleShowControls}
        onMouseLeave={() => {
             if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
             if(isPlaying) setShowControls(false);
        }}
    >
      <video ref={videoRef} src={src} className="w-full h-full object-contain" onClick={togglePlayPause} />

      <div className={`absolute inset-0 transition-opacity duration-300 ${controlsVisible ? 'opacity-100' : 'opacity-0'}`}>
        {/* Play/Pause button in center */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <button
                onClick={togglePlayPause}
                className="pointer-events-auto bg-black/50 text-white p-4 rounded-full transform transition-transform hover:scale-110 focus:outline-none"
                aria-label={isPlaying ? "Pause" : "Play"}
            >
                {isPlaying ? <PauseIcon className="w-8 h-8"/> : <PlayIcon className="w-8 h-8" />}
            </button>
        </div>

        {/* Controls Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
          {/* Progress Bar */}
          <input
            ref={progressRef}
            type="range"
            min="0"
            max={duration || 0}
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-1.5 cursor-pointer video-progress"
          />

          {/* Bottom Controls */}
          <div className="flex items-center justify-between text-white mt-1.5">
            <div className="flex items-center space-x-3">
              <button onClick={togglePlayPause} aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}
              </button>
              <div className="flex items-center group">
                 <button onClick={toggleMute} aria-label={isMuted ? "Unmute" : "Mute"}>
                    {isMuted || volume === 0 ? <VolumeOffIcon className="w-6 h-6" /> : <VolumeUpIcon className="w-6 h-6" />}
                 </button>
                 <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-0 h-1.5 ml-1.5 cursor-pointer transition-all duration-300 group-hover:w-20 video-volume"
                 />
              </div>
            </div>
            <div className="flex items-center space-x-3">
                <span className="text-xs font-mono">{formatTime(progress)} / {formatTime(duration)}</span>
                <button onClick={toggleFullScreen} aria-label={isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}>
                    {isFullScreen ? <ExitFullScreenIcon className="w-6 h-6" /> : <FullScreenIcon className="w-6 h-6" />}
                </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .video-progress, .video-volume {
            -webkit-appearance: none;
            appearance: none;
            background-color: rgba(255, 255, 255, 0.3);
            border-radius: 9999px;
            background-image: linear-gradient(#14B8A6, #14B8A6);
            background-repeat: no-repeat;
            background-size: 0% 100%;
        }
        .video-progress::-webkit-slider-thumb, .video-volume::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 12px;
            width: 12px;
            border-radius: 50%;
            background: white;
            cursor: pointer;
            transition: transform 0.1s ease-in-out;
        }
        .video-progress:hover::-webkit-slider-thumb, .video-volume:hover::-webkit-slider-thumb {
            transform: scale(1.25);
        }
        .video-progress::-moz-range-thumb, .video-volume::-moz-range-thumb {
            height: 12px;
            width: 12px;
            border-radius: 50%;
            background: white;
            cursor: pointer;
            border: none;
        }
      `}</style>
    </div>
  );
};

export default CustomVideoPlayer;