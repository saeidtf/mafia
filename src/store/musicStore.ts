import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SavedMusic {
  id: string;
  name: string;
  dataUrl: string; // base64 data URL
  size: number;
  type: string;
}

interface MusicStore {
  currentMusicFile: File | null;
  musicUrl: string | null;
  isPlaying: boolean;
  volume: number;
  savedMusics: SavedMusic[];
  setMusicFile: (file: File | null) => void;
  setMusicUrl: (url: string | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  addSavedMusic: (file: File) => Promise<void>;
  removeSavedMusic: (id: string) => void;
  playSavedMusic: (music: SavedMusic) => void;
  resetMusic: () => void;
}

export const useMusicStore = create<MusicStore>()(
  persist(
    (set, get) => ({
      currentMusicFile: null,
      musicUrl: null,
      isPlaying: false,
      volume: 0.5,
      savedMusics: [],
      setMusicFile: (file) => {
        // Revoke previous URL if exists
        set((state) => {
          if (state.musicUrl && !state.musicUrl.startsWith('data:')) {
            URL.revokeObjectURL(state.musicUrl);
          }
          return {};
        });
        
        if (file) {
          const url = URL.createObjectURL(file);
          set({ currentMusicFile: file, musicUrl: url });
        } else {
          set({ currentMusicFile: null, musicUrl: null });
        }
      },
      setMusicUrl: (url) => set({ musicUrl: url }),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setVolume: (volume) => {
        set({ volume });
        // Update audio element volume if exists
        const audio = document.getElementById('night-music-audio') as HTMLAudioElement;
        if (audio) {
          audio.volume = volume;
        }
      },
      addSavedMusic: async (file: File) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const dataUrl = reader.result as string;
            const savedMusic: SavedMusic = {
              id: `music-${Date.now()}-${Math.random()}`,
              name: file.name,
              dataUrl,
              size: file.size,
              type: file.type,
            };
            set((state) => ({
              savedMusics: [...state.savedMusics, savedMusic],
            }));
            resolve();
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      },
      removeSavedMusic: (id: string) => {
        set((state) => ({
          savedMusics: state.savedMusics.filter((m) => m.id !== id),
        }));
      },
      playSavedMusic: (music: SavedMusic) => {
        // Revoke previous URL if exists
        set((state) => {
          if (state.musicUrl && !state.musicUrl.startsWith('data:')) {
            URL.revokeObjectURL(state.musicUrl);
          }
          return {};
        });
        set({ musicUrl: music.dataUrl, currentMusicFile: null, isPlaying: true });
      },
      resetMusic: () => {
        set((state) => {
          if (state.musicUrl && !state.musicUrl.startsWith('data:')) {
            URL.revokeObjectURL(state.musicUrl);
          }
          return {
            currentMusicFile: null,
            musicUrl: null,
            isPlaying: false,
          };
        });
      },
    }),
    {
      name: 'mafia-music-storage',
      partialize: (state) => ({
        volume: state.volume,
        savedMusics: state.savedMusics,
        // Don't persist file/url as they can't be serialized
      }),
    }
  )
);

