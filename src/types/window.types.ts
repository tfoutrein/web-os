export type WindowState = 'normal' | 'minimized' | 'maximized';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Window {
  id: string;
  appId: string;
  title: string;
  position: Position;
  size: Size;
  minSize?: Size;
  maxSize?: Size;
  state: WindowState;
  zIndex: number;
  isResizable: boolean;
  isDraggable: boolean;
  isActive: boolean;
  metadata?: Record<string, any>;
  createdAt: Date;
}

export interface CreateWindowParams {
  appId: string;
  title?: string;
  position?: Partial<Position>;
  size?: Partial<Size>;
  metadata?: Record<string, any>;
}

