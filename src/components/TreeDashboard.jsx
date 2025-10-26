import React, { useState, useRef, useEffect } from 'react';
import { THEME } from '../constants/theme';
import { DEFAULT_NODES } from '../constants/defaultNodes';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useCanvasPan } from '../hooks/useCanvasPan';
import { useNodeDrag } from '../hooks/useNodeDrag';
import { layoutTree, layoutHorizontal, layoutRadial, layoutGrid } from '../utils/layoutAlgorithms';
import { addChildNode, deleteNode, updateNode, duplicateNode } from '../utils/nodeOperations';
import Toolbar from './Toolbar';
import Canvas from './Canvas';
import Node from './Node';
import StatusBar from './StatusBar';

const TreeDashboard = () => {
  const [nodes, setNodes, { isSaving }] = useLocalStorage('tree-dashboard-nodes', DEFAULT_NODES);
  const [darkMode, setDarkMode] = useLocalStorage('tree-dashboard-darkMode', true);
  const [layout, setLayout] = useLocalStorage('tree-dashboard-layout', 'tree');
  const [zoom, setZoom] = useLocalStorage('tree-dashboard-zoom', 0.8);
  const [selectedNode, setSelectedNode] = useState(null);
  const [editingNode, setEditingNode] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', subtitle: '', priority: 'medium' });
  const [isSpacePressed, setIsSpacePressed] = useState(false);

  const canvasRef = useRef(null);
  const theme = darkMode ? THEME.dark : THEME.light;

  const { offset, setOffset, isPanning, handleCanvasMouseDown, handleCanvasMouseMove, handleCanvasMouseUp } =
    useCanvasPan();

  const { draggedNode, handleNodeDragStart, handleNodeDrag, handleNodeDragEnd } = useNodeDrag(
    setNodes,
    zoom,
    offset,
    canvasRef
  );

  // Handle node dragging
  useEffect(() => {
    if (draggedNode) {
      document.addEventListener('mousemove', handleNodeDrag);
      document.addEventListener('mouseup', handleNodeDragEnd);
      return () => {
        document.removeEventListener('mousemove', handleNodeDrag);
        document.removeEventListener('mouseup', handleNodeDragEnd);
      };
    }
  }, [draggedNode, handleNodeDrag, handleNodeDragEnd]);

  // Handle keyboard events for spacebar pan and mouse wheel zoom
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && !editingNode) {
        e.preventDefault();
        setIsSpacePressed(true);
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setIsSpacePressed(false);
      }
    };

    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.1 : 0.1;
        setZoom(prev => Math.max(0.3, Math.min(1.5, prev + delta)));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [editingNode, setZoom]);

  const reorganizeLayout = (type) => {
    setLayout(type);
    switch (type) {
      case 'tree':
        layoutTree(nodes, setNodes);
        break;
      case 'horizontal':
        layoutHorizontal(nodes, setNodes);
        break;
      case 'radial':
        layoutRadial(nodes, setNodes);
        break;
      case 'grid':
        layoutGrid(nodes, setNodes);
        break;
      default:
        break;
    }
  };

  const handleAddChild = (parentId) => {
    addChildNode(nodes, setNodes, parentId);
  };

  const handleDeleteNode = (nodeId) => {
    deleteNode(nodes, setNodes, nodeId, setSelectedNode);
    if (editingNode === nodeId) {
      setEditingNode(null);
    }
  };

  const handleDuplicateNode = (nodeId) => {
    duplicateNode(nodes, setNodes, nodeId);
  };

  const startEdit = (nodeId) => {
    const node = nodes[nodeId];
    setEditingNode(nodeId);
    setEditForm({
      title: node.title,
      subtitle: node.subtitle || '',
      priority: node.priority || 'medium'
    });
  };

  const saveEdit = () => {
    if (!editingNode) return;
    updateNode(setNodes, editingNode, {
      title: editForm.title,
      subtitle: editForm.subtitle,
      priority: editForm.priority
    });
    setEditingNode(null);
  };

  const handleZoomIn = () => setZoom(Math.min(1.5, zoom + 0.1));
  const handleZoomOut = () => setZoom(Math.max(0.3, zoom - 0.1));
  
  const handleFitToScreen = () => {
    if (!canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const nodeArray = Object.values(nodes);
    
    if (nodeArray.length === 0) return;
    
    // Calculate bounding box of all nodes
    const minX = Math.min(...nodeArray.map(n => n.x)) - 150;
    const minY = Math.min(...nodeArray.map(n => n.y)) - 100;
    const maxX = Math.max(...nodeArray.map(n => n.x)) + 150;
    const maxY = Math.max(...nodeArray.map(n => n.y)) + 100;
    
    const width = maxX - minX;
    const height = maxY - minY;
    
    // Calculate zoom to fit
    const zoomX = rect.width / width;
    const zoomY = rect.height / height;
    const newZoom = Math.min(zoomX, zoomY, 1.5) * 0.9; // 0.9 for padding
    
    setZoom(newZoom);
    
    // Center the view
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    
    setOffset({
      x: rect.width / 2 - centerX * newZoom,
      y: rect.height / 2 - centerY * newZoom
    });
  };

  const handleCanvasClick = (e) => {
    if (e.target === canvasRef.current || e.target.tagName === 'svg' || e.target.tagName === 'rect') {
      if (e.detail === 2) { // Double click
        handleFitToScreen();
      }
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(nodes, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tree-dashboard-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const importedNodes = JSON.parse(event.target.result);
            setNodes(importedNodes);
          } catch (error) {
            alert('Error importing file. Please check the file format.');
            console.error('Import error:', error);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('Reset to default layout? This will not delete your nodes.')) {
      reorganizeLayout(layout);
    }
  };

  return (
    <div className={`w-full h-screen ${theme.bg} flex flex-col transition-colors duration-200`}>
      <Toolbar
        darkMode={darkMode}
        theme={theme}
        layout={layout}
        zoom={zoom}
        isSaving={isSaving}
        onLayoutChange={reorganizeLayout}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onReset={handleReset}
        onExport={handleExport}
        onImport={handleImport}
        onFitToScreen={handleFitToScreen}
      />

      <Canvas
        ref={canvasRef}
        theme={theme}
        isPanning={isPanning || isSpacePressed}
        nodes={nodes}
        zoom={zoom}
        offset={offset}
        onMouseDown={(e) => handleCanvasMouseDown(e, canvasRef)}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onClick={handleCanvasClick}
      >
        {Object.values(nodes).map((node) => (
          <Node
            key={node.id}
            node={node}
            darkMode={darkMode}
            theme={theme}
            isSelected={selectedNode === node.id}
            isEditing={editingNode === node.id}
            editForm={editForm}
            zoom={zoom}
            offset={offset}
            onDragStart={handleNodeDragStart}
            onSelect={setSelectedNode}
            onEdit={startEdit}
            onSaveEdit={saveEdit}
            onEditFormChange={setEditForm}
            onAddChild={handleAddChild}
            onDelete={handleDeleteNode}
            onDuplicate={handleDuplicateNode}
          />
        ))}
      </Canvas>

      <StatusBar theme={theme} darkMode={darkMode} nodeCount={Object.keys(nodes).length} />
    </div>
  );
};

export default TreeDashboard;
