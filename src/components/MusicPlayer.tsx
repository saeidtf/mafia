import { useRef, useEffect, useState } from 'react';
import { useMusicStore } from '../store/musicStore';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showSavedMusics, setShowSavedMusics] = useState(false);
  const {
    musicUrl,
    isPlaying,
    volume,
    savedMusics,
    setMusicFile,
    setIsPlaying,
    setVolume,
    addSavedMusic,
    removeSavedMusic,
    playSavedMusic,
  } = useMusicStore();

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      // Loop the music
      audio.currentTime = 0;
      audio.play();
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [setIsPlaying]);

  // Update volume when it changes
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
  }, [volume]);

  // Auto-play when music URL changes and isPlaying is true
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && musicUrl && isPlaying) {
      // Small delay to ensure audio is loaded
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.error('Error playing audio:', error);
          setIsPlaying(false);
        });
      }
    } else if (audio && !isPlaying) {
      audio.pause();
    }
  }, [musicUrl, isPlaying, setIsPlaying]);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const audioFiles = Array.from(files).filter((file) => file.type.startsWith('audio/'));
    
    if (audioFiles.length === 0) {
      alert('لطفاً یک فایل صوتی انتخاب کنید');
      return;
    }

    // Add all selected files to saved musics
    for (const file of audioFiles) {
      try {
        await addSavedMusic(file);
      } catch (error) {
        console.error('Error saving music:', error);
      }
    }

    // Play the first selected file
    if (audioFiles[0]) {
      setMusicFile(audioFiles[0]);
      setIsPlaying(true);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (!audio || !musicUrl) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((error) => {
        console.error('Error playing audio:', error);
        setIsPlaying(false);
      });
    }
  };

  const handleStop = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(event.target.value);
    setVolume(newVolume);
  };

  return (
    <Card className="bg-mafia-darker">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">🎵 موسیقی شب</h3>
          {musicUrl && (
            <span className="text-xs text-mafia-muted">
              {isPlaying ? 'در حال پخش' : 'متوقف شده'}
            </span>
          )}
        </div>

        {/* Hidden audio element */}
        <audio
          id="night-music-audio"
          ref={audioRef}
          src={musicUrl || undefined}
          loop
          preload="auto"
        />

        {/* File input */}
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <div className="flex gap-2">
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="secondary"
              className="flex-1"
              size="sm"
            >
              {musicUrl ? 'افزودن آهنگ' : 'انتخاب آهنگ'}
            </Button>
            {savedMusics.length > 0 && (
              <Button
                onClick={() => setShowSavedMusics(!showSavedMusics)}
                variant="ghost"
                size="sm"
              >
                {showSavedMusics ? '✕' : '📁'}
              </Button>
            )}
          </div>
        </div>

        {/* Saved musics list */}
        {showSavedMusics && savedMusics.length > 0 && (
          <div className="space-y-2 max-h-48 overflow-y-auto border border-mafia-border rounded-lg p-2 bg-mafia-dark">
            <div className="flex items-center justify-between mb-2 px-2">
              <div className="text-xs text-mafia-muted">
                آهنگ‌های ذخیره شده ({savedMusics.length})
              </div>
              <button
                onClick={() => setShowSavedMusics(false)}
                className="text-xs text-mafia-muted hover:text-mafia-text"
              >
                بستن
              </button>
            </div>
            {savedMusics.map((music) => (
              <div
                key={music.id}
                className={`flex items-center justify-between gap-2 p-2 rounded border transition-colors cursor-pointer ${
                  musicUrl === music.dataUrl
                    ? 'bg-mafia-primary/20 border-mafia-primary'
                    : 'bg-mafia-card border-mafia-border hover:bg-mafia-card-hover'
                }`}
              >
                <button
                  onClick={() => playSavedMusic(music)}
                  className="flex-1 text-right text-sm text-mafia-text truncate min-w-0"
                  title={music.name}
                >
                  <span className="inline-block ml-1">
                    {musicUrl === music.dataUrl && isPlaying ? '▶ ' : musicUrl === music.dataUrl ? '⏸ ' : ''}
                  </span>
                  <span className="truncate">{music.name}</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (musicUrl === music.dataUrl) {
                      setIsPlaying(false);
                      setMusicFile(null);
                    }
                    removeSavedMusic(music.id);
                  }}
                  className="text-mafia-danger hover:text-red-400 text-xs px-2 flex-shrink-0"
                  title="حذف"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Controls */}
        {musicUrl && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Button
                onClick={handlePlayPause}
                variant={isPlaying ? 'secondary' : 'primary'}
                size="sm"
                className="flex-1"
              >
                {isPlaying ? '⏸ توقف' : '▶ پخش'}
              </Button>
              <Button
                onClick={handleStop}
                variant="ghost"
                size="sm"
              >
                ⏹
              </Button>
            </div>

            {/* Volume control */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs text-mafia-muted">
                <span>صدا</span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-2 bg-mafia-dark rounded-lg appearance-none cursor-pointer accent-mafia-primary"
              />
            </div>
          </div>
        )}

        {!musicUrl && savedMusics.length === 0 && (
          <p className="text-sm text-mafia-muted text-center py-2">
            یک فایل صوتی انتخاب کنید تا در طول شب پخش شود
          </p>
        )}

        {!musicUrl && savedMusics.length > 0 && (
          <p className="text-sm text-mafia-muted text-center py-2">
            یک آهنگ از لیست بالا انتخاب کنید
          </p>
        )}
      </div>
    </Card>
  );
}

