interface ResizeHandleProps {
  position: 'nw' | 'ne' | 'sw' | 'se' | 'n' | 'e' | 's' | 'w';
  onResizeStart: (position: string, e: React.MouseEvent) => void;
}

export const ResizeHandle = ({ position, onResizeStart }: ResizeHandleProps) => {
  const cursorMap = {
    nw: 'cursor-nw-resize',
    ne: 'cursor-ne-resize',
    sw: 'cursor-sw-resize',
    se: 'cursor-se-resize',
    n: 'cursor-n-resize',
    e: 'cursor-e-resize',
    s: 'cursor-s-resize',
    w: 'cursor-w-resize',
  };

  const getHandleStyle = (): React.CSSProperties => {
    const handleSize = 8;
    const cornerSize = 16;

    const styles: Record<string, React.CSSProperties> = {
      // Corners
      nw: { top: 0, left: 0, width: cornerSize, height: cornerSize },
      ne: { top: 0, right: 0, width: cornerSize, height: cornerSize },
      sw: { bottom: 0, left: 0, width: cornerSize, height: cornerSize },
      se: { bottom: 0, right: 0, width: cornerSize, height: cornerSize },
      
      // Edges
      n: { top: 0, left: cornerSize, right: cornerSize, height: handleSize },
      s: { bottom: 0, left: cornerSize, right: cornerSize, height: handleSize },
      w: { left: 0, top: cornerSize, bottom: cornerSize, width: handleSize },
      e: { right: 0, top: cornerSize, bottom: cornerSize, width: handleSize },
    };

    return styles[position];
  };

  return (
    <div
      className={`absolute ${cursorMap[position]} z-10`}
      style={getHandleStyle()}
      onMouseDown={(e) => {
        e.stopPropagation();
        onResizeStart(position, e);
      }}
    />
  );
};

