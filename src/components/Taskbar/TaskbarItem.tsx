import { useOSStore } from '../../store';

interface TaskbarItemProps {
  windowId: string;
}

export const TaskbarItem = ({ windowId }: TaskbarItemProps) => {
  const window = useOSStore((state) =>
    state.windows.find((w) => w.id === windowId)
  );
  const focusWindow = useOSStore((state) => state.focusWindow);
  const restoreWindow = useOSStore((state) => state.restoreWindow);

  if (!window) return null;

  const handleClick = () => {
    if (window.state === 'minimized') {
      restoreWindow(windowId);
    } else {
      focusWindow(windowId);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`px-3 h-9 flex items-center gap-2 rounded transition-colors min-w-[120px] max-w-[200px] ${
        window.isActive && window.state !== 'minimized'
          ? 'bg-gray-700 text-white'
          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
      }`}
      title={window.title}
    >
      <span className="truncate text-sm">{window.title}</span>
    </button>
  );
};

