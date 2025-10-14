import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { OSStore } from './types';
import { createWindowsSlice } from './slices/windowsSlice';
import { createAppsSlice } from './slices/appsSlice';
import { createConfigSlice } from './slices/configSlice';
import { createFilesSlice } from './slices/filesSlice';

export const useOSStore = create<OSStore>()(
  devtools(
    (...a) => ({
      ...createWindowsSlice(...a),
      ...createAppsSlice(...a),
      ...createConfigSlice(...a),
      ...createFilesSlice(...a),
    }),
    { name: 'OS Store' }
  )
);

