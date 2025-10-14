import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOSStore } from '../../store';
import type { Position } from '../../types/window.types';

interface DesktopIconProps {
  appId: string;
  position: Position;
}

export const DesktopIcon = ({ appId, position }: DesktopIconProps) => {
  const app = useOSStore((state) => state.getApplication(appId));
  const openWindow = useOSStore((state) => state.openWindow);
  const updateIconPosition = useOSStore((state) => state.updateIconPosition);
  
  const [isSelected, setIsSelected] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const startPosition = useRef({ x: 0, y: 0 });

  // Hooks MUST be called before any early returns
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaX = e.clientX - dragStart.current.x;
      const deltaY = e.clientY - dragStart.current.y;

      const newPosition = {
        x: Math.max(0, startPosition.current.x + deltaX),
        y: Math.max(0, startPosition.current.y + deltaY),
      };

      updateIconPosition(appId, newPosition);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, appId, updateIconPosition]);

  // Early return AFTER all hooks
  if (!app) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    setIsSelected(true);
    setIsDragging(true);
    
    dragStart.current = { x: e.clientX, y: e.clientY };
    startPosition.current = { ...position };
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openWindow({ appId });
  };

  return (
    <motion.div
      className={`absolute cursor-pointer select-none`}
      style={{
        left: position.x,
        top: position.y,
        width: 80,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
    >
      <div
        className={`
          flex flex-col items-center gap-1 p-2 rounded-lg transition-colors
          ${isSelected ? 'bg-blue-500 bg-opacity-30' : 'hover:bg-white hover:bg-opacity-10'}
          ${isDragging ? 'cursor-grabbing' : 'cursor-pointer'}
        `}
      >
        {/* Icon */}
        <div className="w-12 h-12 bg-white bg-opacity-90 rounded-lg flex items-center justify-center shadow-lg">
          {app.icon ? (
            <img src={app.icon} alt={app.name} className="w-8 h-8" />
          ) : (
            <svg
              className="w-8 h-8 text-gray-600"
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

        {/* Label */}
        <span className="text-xs text-white text-center drop-shadow-lg font-medium break-words max-w-full">
          {app.name}
        </span>
      </div>
    </motion.div>
  );
};

