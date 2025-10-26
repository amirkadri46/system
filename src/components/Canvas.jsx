import React, { useMemo } from 'react';

const Canvas = React.forwardRef(({
  theme,
  isPanning,
  nodes,
  zoom,
  offset,
  children,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onClick
}, ref) => {
  const connections = useMemo(() => {
    const lines = [];
    Object.values(nodes).forEach(node => {
      if (node.children && node.children.length > 0) {
        node.children.forEach(childId => {
          const child = nodes[childId];
          if (child) {
            // Calculate connection points with proper zoom scaling
            const x1 = node.x * zoom + offset.x;
            const y1 = (node.y + 40) * zoom + offset.y; // Bottom of parent node
            const x2 = child.x * zoom + offset.x;
            const y2 = (child.y - 40) * zoom + offset.y; // Top of child node

            // Smooth curved connection
            const midY = (y1 + y2) / 2;
            const path = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;

            lines.push(
              <path
                key={`${node.id}-${childId}`}
                d={path}
                stroke={theme.line}
                strokeWidth={2.5}
                fill="none"
                opacity={0.5}
                strokeLinecap="round"
                style={{ transition: 'none' }}
              />
            );
          }
        });
      }
    });
    return lines;
  }, [nodes, zoom, offset, theme.line]);

  return (
    <div
      ref={ref}
      className={`flex-1 relative overflow-hidden select-none ${
        isPanning ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onClick={onClick}
      style={{ 
        willChange: 'transform',
        backgroundColor: theme.canvas
      }}
    >
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ willChange: 'contents' }}
      >
        <defs>
          <pattern
            id="grid"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#888888" opacity="0.3" />
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <g style={{ willChange: 'transform' }}>
          {connections}
        </g>
      </svg>
      {children}
    </div>
  );
});

Canvas.displayName = 'Canvas';

export default React.memo(Canvas);
