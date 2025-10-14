import { useRef, useEffect, useCallback } from 'react';
import { useOSStore } from '../store';
import type { Position, Size } from '../types/window.types';

interface UseWindowResizeParams {
  windowId: string;
  minSize?: Size;
  maxSize?: Size;
}

export const useWindowResize = ({ windowId, minSize, maxSize }: UseWindowResizeParams) => {
  const isResizing = useRef(false);
  const resizeDirection = useRef<string>('');
  const startPos = useRef({ x: 0, y: 0 });
  const startSize = useRef({ width: 0, height: 0 });
  const startWindowPos = useRef({ x: 0, y: 0 });

  const handleResizeStart = useCallback((direction: string, e: React.MouseEvent) => {
    const window = useOSStore.getState().windows.find((w) => w.id === windowId);
    if (!window) return;

    isResizing.current = true;
    resizeDirection.current = direction;
    startPos.current = { x: e.clientX, y: e.clientY };
    startSize.current = { ...window.size };
    startWindowPos.current = { ...window.position };

    e.preventDefault();
    e.stopPropagation();
  }, [windowId]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing.current) return;

      const deltaX = e.clientX - startPos.current.x;
      const deltaY = e.clientY - startPos.current.y;

      let newPosition: Position = { ...startWindowPos.current };
      let newSize: Size = { ...startSize.current };

      const min = minSize || { width: 300, height: 200 };
      const max = maxSize || { width: globalThis.innerWidth, height: globalThis.innerHeight - 48 };

      switch (resizeDirection.current) {
        case 'se': // Bottom-Right
          newSize.width = Math.max(min.width, Math.min(max.width, startSize.current.width + deltaX));
          newSize.height = Math.max(min.height, Math.min(max.height, startSize.current.height + deltaY));
          break;

        case 'sw': // Bottom-Left
          newSize.width = Math.max(min.width, Math.min(max.width, startSize.current.width - deltaX));
          newSize.height = Math.max(min.height, Math.min(max.height, startSize.current.height + deltaY));
          newPosition.x = startWindowPos.current.x + (startSize.current.width - newSize.width);
          break;

        case 'ne': // Top-Right
          newSize.width = Math.max(min.width, Math.min(max.width, startSize.current.width + deltaX));
          newSize.height = Math.max(min.height, Math.min(max.height, startSize.current.height - deltaY));
          newPosition.y = startWindowPos.current.y + (startSize.current.height - newSize.height);
          break;

        case 'nw': // Top-Left
          newSize.width = Math.max(min.width, Math.min(max.width, startSize.current.width - deltaX));
          newSize.height = Math.max(min.height, Math.min(max.height, startSize.current.height - deltaY));
          newPosition.x = startWindowPos.current.x + (startSize.current.width - newSize.width);
          newPosition.y = startWindowPos.current.y + (startSize.current.height - newSize.height);
          break;

        case 'n': // Top
          newSize.height = Math.max(min.height, Math.min(max.height, startSize.current.height - deltaY));
          newPosition.y = startWindowPos.current.y + (startSize.current.height - newSize.height);
          break;

        case 's': // Bottom
          newSize.height = Math.max(min.height, Math.min(max.height, startSize.current.height + deltaY));
          break;

        case 'w': // Left
          newSize.width = Math.max(min.width, Math.min(max.width, startSize.current.width - deltaX));
          newPosition.x = startWindowPos.current.x + (startSize.current.width - newSize.width);
          break;

        case 'e': // Right
          newSize.width = Math.max(min.width, Math.min(max.width, startSize.current.width + deltaX));
          break;
      }

      // Update store
      useOSStore.getState().updateWindowSize(windowId, newSize);
      if (newPosition.x !== startWindowPos.current.x || newPosition.y !== startWindowPos.current.y) {
        useOSStore.getState().updateWindowPosition(windowId, newPosition);
      }
    };

    const handleMouseUp = () => {
      isResizing.current = false;
      resizeDirection.current = '';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [windowId, minSize, maxSize]);

  return {
    handleResizeStart,
    isResizing: isResizing.current,
  };
};

