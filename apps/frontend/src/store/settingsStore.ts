import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  taskManagementEnabled: boolean;
  toggleTaskManagement: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      taskManagementEnabled: true, // Default to true
      toggleTaskManagement: (enabled) => set({ taskManagementEnabled: enabled }),
    }),
    {
      name: 'erp-settings',
    }
  )
);
