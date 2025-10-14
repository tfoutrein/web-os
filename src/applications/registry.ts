import type { Application } from '../types/application.types';
import { TestApp } from './TestApp';
import { Calculator } from './Calculator';
import { FileExplorer } from './FileExplorer';
import { TextEditor } from './TextEditor';

export const applicationRegistry: Application[] = [
  {
    id: 'text-editor',
    name: 'Text Editor',
    icon: '',
    component: TextEditor,
    defaultWindowConfig: {
      width: 700,
      height: 500,
      minWidth: 400,
      minHeight: 300,
      isResizable: true,
      isDraggable: true,
    },
    category: 'productivity',
    allowMultipleInstances: true,
    description: 'Edit text files',
  },
  {
    id: 'file-explorer',
    name: 'File Explorer',
    icon: '',
    component: FileExplorer,
    defaultWindowConfig: {
      width: 800,
      height: 600,
      minWidth: 600,
      minHeight: 400,
      isResizable: true,
      isDraggable: true,
    },
    category: 'system',
    allowMultipleInstances: false,
    description: 'Browse and manage your files',
  },
  {
    id: 'test-app',
    name: 'Test App',
    icon: '',
    component: TestApp,
    defaultWindowConfig: {
      width: 500,
      height: 400,
      isResizable: true,
      isDraggable: true,
    },
    category: 'system',
    allowMultipleInstances: true,
    description: 'Test application for window management',
  },
  {
    id: 'calculator',
    name: 'Calculator',
    icon: '',
    component: Calculator,
    defaultWindowConfig: {
      width: 400,
      height: 550,
      minWidth: 350,
      minHeight: 500,
      isResizable: true,
      isDraggable: true,
    },
    category: 'utilities',
    allowMultipleInstances: false,
    description: 'Simple calculator application',
  },
];

