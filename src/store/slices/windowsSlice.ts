import type { StateCreator } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { OSStore, WindowsState, WindowsActions } from '../types';
import type { Window, CreateWindowParams, Position, Size } from '../../types/window.types';

const BASE_Z_INDEX = 100;

export const createWindowsSlice: StateCreator<
  OSStore,
  [],
  [],
  WindowsState & WindowsActions
> = (set, get) => ({
  windows: [],
  activeWindowId: null,
  nextZIndex: BASE_Z_INDEX,

  openWindow: (params: CreateWindowParams) => {
    const { appId, metadata } = params;
    const app = get().getApplication(appId);

    if (!app) {
      console.error(`Application ${appId} not found`);
      return '';
    }

    // Check if we're opening a file that's already open (for text-editor)
    if (metadata?.fileId) {
      const existingWindow = get().windows.find(
        (w) => w.appId === appId && w.metadata?.fileId === metadata.fileId
      );
      if (existingWindow) {
        console.log('File already open in window, focusing...');
        get().focusWindow(existingWindow.id);
        return existingWindow.id;
      }
    }
    
    // Check if multiple instances are allowed (for apps without fileId)
    if (!app.allowMultipleInstances && !metadata?.fileId) {
      const existingWindow = get().windows.find((w) => w.appId === appId);
      if (existingWindow) {
        get().focusWindow(existingWindow.id);
        return existingWindow.id;
      }
    }

    const windowId = uuidv4();
    const config = app.defaultWindowConfig;

    const newWindow: Window = {
      id: windowId,
      appId,
      title: params.title || app.name,
      position: {
        x: params.position?.x ?? Math.random() * 200 + 100,
        y: params.position?.y ?? Math.random() * 100 + 50,
      },
      size: {
        width: params.size?.width ?? config.width,
        height: params.size?.height ?? config.height,
      },
      minSize: config.minWidth && config.minHeight
        ? { width: config.minWidth, height: config.minHeight }
        : undefined,
      state: 'normal',
      zIndex: get().nextZIndex,
      isResizable: config.isResizable,
      isDraggable: config.isDraggable ?? true,
      isActive: true,
      metadata,
      createdAt: new Date(),
    };

    console.log('Opening window:', newWindow.title, 'with metadata:', metadata);

    set((state) => ({
      windows: state.windows.map((w) => ({ ...w, isActive: false })).concat(newWindow),
      activeWindowId: windowId,
      nextZIndex: state.nextZIndex + 1,
    }));

    return windowId;
  },

  closeWindow: (windowId: string) => {
    set((state) => {
      const windows = state.windows.filter((w) => w.id !== windowId);
      const activeWindowId =
        state.activeWindowId === windowId
          ? windows.length > 0
            ? windows[windows.length - 1].id
            : null
          : state.activeWindowId;

      return {
        windows: windows.map((w) => ({
          ...w,
          isActive: w.id === activeWindowId,
        })),
        activeWindowId,
      };
    });
  },

  minimizeWindow: (windowId: string) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId
          ? { ...w, state: 'minimized' as const, isActive: false }
          : w
      ),
      activeWindowId: state.activeWindowId === windowId ? null : state.activeWindowId,
    }));
  },

  maximizeWindow: (windowId: string) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, state: 'maximized' as const } : w
      ),
    }));
  },

  restoreWindow: (windowId: string) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, state: 'normal' as const, isActive: true } : { ...w, isActive: false }
      ),
      activeWindowId: windowId,
    }));
  },

  focusWindow: (windowId: string) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId
          ? { ...w, isActive: true, zIndex: state.nextZIndex }
          : { ...w, isActive: false }
      ),
      activeWindowId: windowId,
      nextZIndex: state.nextZIndex + 1,
    }));
  },

  updateWindowPosition: (windowId: string, position: Position) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, position } : w
      ),
    }));
  },

  updateWindowSize: (windowId: string, size: Size) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, size } : w
      ),
    }));
  },
});

