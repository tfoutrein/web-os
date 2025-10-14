import type { Window, CreateWindowParams, Position, Size } from '../types/window.types';
import type { Application } from '../types/application.types';
import type { FileSystem, FileNode } from '../types/filesystem.types';

export interface WindowsState {
  windows: Window[];
  activeWindowId: string | null;
  nextZIndex: number;
}

export interface WindowsActions {
  openWindow: (params: CreateWindowParams) => string;
  closeWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  updateWindowPosition: (windowId: string, position: Position) => void;
  updateWindowSize: (windowId: string, size: Size) => void;
}

export interface ApplicationsState {
  applications: Application[];
}

export interface ApplicationsActions {
  registerApplication: (app: Application) => void;
  getApplication: (appId: string) => Application | undefined;
}

export interface DesktopIconData {
  appId: string;
  position: Position;
}

export interface ConfigState {
  theme: 'light' | 'dark';
  wallpaper: string;
  desktopIcons: DesktopIconData[];
  gridSize: number;
  snapToGrid: boolean;
}

export interface ConfigActions {
  setTheme: (theme: 'light' | 'dark') => void;
  setWallpaper: (wallpaper: string) => void;
  updateIconPosition: (appId: string, position: Position) => void;
  addIconToDesktop: (appId: string, position?: Position) => void;
  removeIconFromDesktop: (appId: string) => void;
}

export interface FileSystemState {
  fileSystem: FileSystem;
}

export interface FileSystemActions {
  createFile: (parentId: string, name: string, content?: string) => string;
  createFolder: (parentId: string, name: string) => string;
  deleteNode: (nodeId: string) => void;
  renameNode: (nodeId: string, newName: string) => void;
  updateFileContent: (fileId: string, content: string) => void;
  getNode: (nodeId: string) => FileNode | undefined;
  getChildren: (parentId: string) => FileNode[];
}

export type OSStore = WindowsState &
  WindowsActions &
  ApplicationsState &
  ApplicationsActions &
  ConfigState &
  ConfigActions &
  FileSystemState &
  FileSystemActions;

