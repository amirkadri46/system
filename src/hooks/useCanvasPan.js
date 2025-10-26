import { useState, useCallback, useRef } from 'react';

export const useCanvasPan = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  const handleCanvasMouseDown = useCallback((e, canvasRef) => {
    if (e.target === canvasRef.current || e.target.tagName === 'svg' || e.target.tagName === 'rect' || e.target.tagName === 'path') {
      setIsPanning(true);
      panStart.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    }
  }, [offset]);

  const handleCanvasMouseMove = useCallback((e) => {
    if (!isPanning) return;

    // Cancel previous animation frame
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
    }

    // Use requestAnimationFrame for smooth panning
    rafId.current = requestAnimationFrame(() => {
      setOffset({
        x: e.clientX - panStart.current.x,
        y: e.clientY - panStart.current.y
      });
    });
  }, [isPanning]);

  const handleCanvasMouseUp = useCallback(() => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
    }
    setIsPanning(false);
  }, []);

  return {
    offset,
    setOffset,
    isPanning,
    handleCanvasMouseDown,
    handleCanvasMouseMove,
    handleCanvasMouseUp
  };
};
