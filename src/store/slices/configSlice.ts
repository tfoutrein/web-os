import type { StateCreator } from 'zustand';
import type { OSStore, ConfigState, ConfigActions } from '../types';

const getDefaultIcons = () => [
  { appId: 'file-explorer', position: { x: 20, y: 20 } },
  { appId: 'text-editor', position: { x: 20, y: 120 } },
  { appId: 'calculator', position: { x: 20, y: 220 } },
  { appId: 'test-app', position: { x: 20, y: 320 } },
];

export const createConfigSlice: StateCreator<
  OSStore,
  [],
  [],
  ConfigState & ConfigActions
> = (set) => ({
  theme: 'light',
  wallpaper: '/wallpapers/default.jpg',
  desktopIcons: getDefaultIcons(),
  gridSize: 80,
  snapToGrid: false,

  setTheme: (theme) => {
    set({ theme });
  },

  setWallpaper: (wallpaper) => {
    set({ wallpaper });
  },

  updateIconPosition: (appId, position) => {
    set((state) => ({
      desktopIcons: state.desktopIcons.map((icon) =>
        icon.appId === appId ? { ...icon, position } : icon
      ),
    }));
  },

  addIconToDesktop: (appId, position) => {
    set((state) => {
      const exists = state.desktopIcons.some((icon) => icon.appId === appId);
      if (exists) return state;

      const newPosition = position || {
        x: 20,
        y: 20 + state.desktopIcons.length * 100,
      };

      return {
        desktopIcons: [...state.desktopIcons, { appId, position: newPosition }],
      };
    });
  },

  removeIconFromDesktop: (appId) => {
    set((state) => ({
      desktopIcons: state.desktopIcons.filter((icon) => icon.appId !== appId),
    }));
  },
});

