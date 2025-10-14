import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOSStore } from '../../store';
import { WindowHeader } from './WindowHeader';
import { ResizeHandle } from './ResizeHandle';
import { useWindowResize } from '../../hooks/useWindowResize';

interface WindowProps {
  windowId: string;
}

export const Window = ({ windowId }: WindowProps) => {
  const window = useOSStore((state) =>
    state.windows.find((w) => w.id === windowId)
  );
  const getApplication = useOSStore((state) => state.getApplication);
  const focusWindow = useOSStore((state) => state.focusWindow);
  const updateWindowPosition = useOSStore((state) => state.updateWindowPosition);

  const windowRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  
  const { handleResizeStart } = useWindowResize({
    windowId,
    minSize: window?.minSize,
    maxSize: window?.maxSize,
  });

  if (!window) return null;

  const app = getApplication(window.appId);
  if (!app) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    // Only focus if clicked on window, not on header (header handles its own drag)
    if (e.target === windowRef.current) {
      focusWindow(windowId);
    }
  };

  const handleHeaderDragStart = (e: React.MouseEvent) => {
    if (!window.isDraggable) return;
    
    isDragging.current = true;
    dragOffset.current = {
      x: e.clientX - window.position.x,
      y: e.clientY - window.position.y,
    };
    focusWindow(windowId);
    e.preventDefault();
    e.stopPropagation();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;

      const newX = e.clientX - dragOffset.current.x;
      const newY = e.clientY - dragOffset.current.y;

      // Constrain to screen bounds
      const maxX = globalThis.innerWidth - 100;
      const maxY = globalThis.innerHeight - 100;

      updateWindowPosition(windowId, {
        x: Math.max(0, Math.min(newX, maxX)),
        y: Math.max(0, Math.min(newY, maxY)),
      });
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [windowId, updateWindowPosition]);

  const windowStyle: React.CSSProperties = {
    left: window.state === 'maximized' ? 0 : window.position.x,
    top: window.state === 'maximized' ? 0 : window.position.y,
    width: window.state === 'maximized' ? '100%' : window.size.width,
    height:
      window.state === 'maximized'
        ? 'calc(100vh - 48px)'
        : window.size.height,
    zIndex: window.zIndex,
  };

  return (
    <motion.div
      ref={windowRef}
      className="absolute pointer-events-auto"
      style={windowStyle}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      onMouseDown={handleMouseDown}
    >
      <div
        className={`flex flex-col h-full bg-white rounded-lg shadow-2xl overflow-hidden relative ${
          window.isActive ? 'ring-2 ring-blue-500' : ''
        }`}
      >
        <WindowHeader windowId={windowId} onDragStart={handleHeaderDragStart} />
        
        <div className="flex-1 overflow-hidden">
          <app.component windowId={windowId} />
        </div>

        {/* Resize Handles - only if resizable and not maximized */}
        {window.isResizable && window.state !== 'maximized' && (
          <>
            <ResizeHandle position="nw" onResizeStart={handleResizeStart} />
            <ResizeHandle position="ne" onResizeStart={handleResizeStart} />
            <ResizeHandle position="sw" onResizeStart={handleResizeStart} />
            <ResizeHandle position="se" onResizeStart={handleResizeStart} />
            <ResizeHandle position="n" onResizeStart={handleResizeStart} />
            <ResizeHandle position="e" onResizeStart={handleResizeStart} />
            <ResizeHandle position="s" onResizeStart={handleResizeStart} />
            <ResizeHandle position="w" onResizeStart={handleResizeStart} />
          </>
        )}
      </div>
    </motion.div>
  );
};

