import { useEffect, useRef } from 'react';
import { useOSStore } from '../../store';

interface StartMenuProps {
  onClose: () => void;
}

export const StartMenu = ({ onClose }: StartMenuProps) => {
  const applications = useOSStore((state) => state.applications);
  const openWindow = useOSStore((state) => state.openWindow);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleAppClick = (appId: string) => {
    openWindow({ appId });
    onClose();
  };

  return (
    <div
      ref={menuRef}
      className="absolute bottom-14 left-2 w-96 bg-gray-800 rounded-lg shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <h2 className="text-white font-bold text-lg">Applications</h2>
      </div>

      {/* Applications List */}
      <div className="p-2 max-h-96 overflow-y-auto">
        {applications.length === 0 ? (
          <div className="p-4 text-center text-gray-400">
            No applications available
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {applications.map((app) => (
              <button
                key={app.id}
                onClick={() => handleAppClick(app.id)}
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-700 transition-colors group"
              >
                <div className="w-12 h-12 bg-gray-600 rounded flex items-center justify-center group-hover:bg-gray-500 transition-colors">
                  {app.icon ? (
                    <img
                      src={app.icon}
                      alt={app.name}
                      className="w-8 h-8"
                    />
                  ) : (
                    <svg
                      className="w-8 h-8 text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-white text-center">
                  {app.name}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

