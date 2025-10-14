import type { ComponentType } from 'react';

export interface ApplicationProps {
  windowId: string;
}

export interface DefaultWindowConfig {
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  isResizable: boolean;
  isDraggable?: boolean;
}

export interface Application {
  id: string;
  name: string;
  icon: string;
  component: ComponentType<ApplicationProps>;
  defaultWindowConfig: DefaultWindowConfig;
  category?: string;
  allowMultipleInstances: boolean;
  description?: string;
}

export type ApplicationCategory = 'utilities' | 'system' | 'games' | 'productivity' | 'other';

