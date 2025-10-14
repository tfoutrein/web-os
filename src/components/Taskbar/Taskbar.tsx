import { useState } from 'react';
import { useOSStore } from '../../store';
import { StartMenu } from './StartMenu';
import { TaskbarItem } from './TaskbarItem';
import { Clock } from './Clock';

export const Taskbar = () => {
  const [showStartMenu, setShowStartMenu] = useState(false);
  const windows = useOSStore((state) => state.windows);

  return (
    <>
      {/* Start Menu */}
      {showStartMenu && (
        <StartMenu onClose={() => setShowStartMenu(false)} />
      )}

      {/* Taskbar */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gray-900 shadow-lg flex items-center px-2 gap-2 z-50">
        {/* Start Button */}
        <button
          onClick={() => setShowStartMenu(!showStartMenu)}
          className="px-4 h-9 flex items-center gap-2 rounded hover:bg-gray-700 transition-colors text-white font-medium"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          Start
        </button>

        {/* Separator */}
        <div className="w-px h-8 bg-gray-700" />

        {/* Window Buttons */}
        <div className="flex-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
          {windows.map((window) => (
            <TaskbarItem key={window.id} windowId={window.id} />
          ))}
        </div>

        {/* System Tray */}
        <div className="flex items-center gap-2">
          <Clock />
        </div>
      </div>
    </>
  );
};

