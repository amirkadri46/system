import { useState, useCallback, useRef } from 'react';

export const useNodeDrag = (setNodes, zoom, offset, canvasRef) => {
  const [draggedNode, setDraggedNode] = useState(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const lastPosition = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  const handleNodeDragStart = useCallback((e, nodeId, node) => {
    e.stopPropagation();
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Calculate the mouse offset from the node center
    const nodeScreenX = node.x * zoom + offset.x;
    const nodeScreenY = node.y * zoom + offset.y;
    
    dragOffset.current = {
      x: e.clientX - nodeScreenX,
      y: e.clientY - nodeScreenY
    };
    
    lastPosition.current = { x: node.x, y: node.y };
    setDraggedNode(nodeId);
  }, [zoom, offset, canvasRef]);

  const handleNodeDrag = useCallback((e) => {
    if (!draggedNode || !canvasRef.current) return;
    
    // Cancel previous animation frame
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
    }

    // Use requestAnimationFrame for smooth updates
    rafId.current = requestAnimationFrame(() => {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - offset.x - dragOffset.current.x) / zoom;
      const y = (e.clientY - rect.top - offset.y - dragOffset.current.y) / zoom;

      lastPosition.current = { x, y };

      setNodes(prev => ({
        ...prev,
        [draggedNode]: {
          ...prev[draggedNode],
          x: x,
          y: y
        }
      }));
    });
  }, [draggedNode, zoom, offset, setNodes, canvasRef]);

  const handleNodeDragEnd = useCallback((pushToHistory) => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
    }
    
    // Push the final state to history for undo functionality
    if (draggedNode && pushToHistory) {
      pushToHistory();
    }
    
    setDraggedNode(null);
  }, [draggedNode]);

  return {
    draggedNode,
    handleNodeDragStart,
    handleNodeDrag,
    handleNodeDragEnd
  };
};
