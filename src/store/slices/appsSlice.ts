import type { StateCreator } from 'zustand';
import type { OSStore, ApplicationsState, ApplicationsActions } from '../types';
import type { Application } from '../../types/application.types';

export const createAppsSlice: StateCreator<
  OSStore,
  [],
  [],
  ApplicationsState & ApplicationsActions
> = (set, get) => ({
  applications: [],

  registerApplication: (app: Application) => {
    set((state) => {
      // Check if app already exists
      const exists = state.applications.some((a) => a.id === app.id);
      if (exists) {
        console.warn(`Application ${app.id} is already registered`);
        return state;
      }

      return {
        applications: [...state.applications, app],
      };
    });
  },

  getApplication: (appId: string) => {
    return get().applications.find((app) => app.id === appId);
  },
});

