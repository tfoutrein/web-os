import { useOSStore } from '../../store';
import { Window } from '../Window/Window';
import { Taskbar } from '../Taskbar/Taskbar';
import { DesktopIcon } from './DesktopIcon';

export const Desktop = () => {
  const windows = useOSStore((state) => state.windows);
  const wallpaper = useOSStore((state) => state.wallpaper);
  const desktopIcons = useOSStore((state) => state.desktopIcons);

  const handleDesktopClick = () => {
    // Deselect all icons when clicking on empty desktop
    // This will be implemented when we add selection state management
  };

  return (
    <div 
      className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500"
      onClick={handleDesktopClick}
    >
      {/* Wallpaper */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: wallpaper ? `url(${wallpaper})` : undefined,
        }}
      />

      {/* Desktop Icons Area */}
      <div className="absolute inset-0 p-4">
        {desktopIcons.map((icon) => (
          <DesktopIcon
            key={icon.appId}
            appId={icon.appId}
            position={icon.position}
          />
        ))}
      </div>

      {/* Windows Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {windows
          .filter((w) => w.state !== 'minimized')
          .map((window) => (
            <Window key={window.id} windowId={window.id} />
          ))}
      </div>

      {/* Taskbar */}
      <Taskbar />
    </div>
  );
};

