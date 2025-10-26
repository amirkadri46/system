import React, { useState, useRef, useEffect } from "react";
import { THEME } from "../constants/theme";
import { DEFAULT_NODES } from "../constants/defaultNodes";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useCanvasPan } from "../hooks/useCanvasPan";
import { useNodeDrag } from "../hooks/useNodeDrag";
import { useHistory } from "../hooks/useHistory";
import {
  layoutTree,
  layoutHorizontal,
  layoutRadial,
  layoutGrid,
} from "../utils/layoutAlgorithms";
import {
  addChildNode,
  deleteNode,
  updateNode,
  duplicateNode,
} from "../utils/nodeOperations";
import Toolbar from "./Toolbar";
import Canvas from "./Canvas";
import Node from "./Node";
import StatusBar from "./StatusBar";
import SmartAIAssistant from "./AIAssistant";

const TreeDashboard = () => {
  const [nodes, setNodes, { isSaving }] = useLocalStorage(
    "tree-dashboard-nodes",
    DEFAULT_NODES
  );
  const [darkMode, setDarkMode] = useLocalStorage(
    "tree-dashboard-darkMode",
    true
  );
  const [layout, setLayout] = useLocalStorage("tree-dashboard-layout", "tree");
  const [zoom, setZoom] = useLocalStorage("tree-dashboard-zoom", 0.8);
  const [selectedNode, setSelectedNode] = useState(null);
  const [editingNode, setEditingNode] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    subtitle: "",
    description: "",
    priority: "medium",
    progress: 0,
    tags: [],
    color: null,
    icon: null,
  });
  const [isSpacePressed, setIsSpacePressed] = useState(false);
  const [filteredNodeIds, setFilteredNodeIds] = useState([]);
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  const canvasRef = useRef(null);
  const theme = darkMode ? THEME.dark : THEME.light;

  // History management
  const { pushState, undo, redo, canUndo, canRedo } = useHistory(nodes);

  const {
    offset,
    setOffset,
    isPanning,
    handleCanvasMouseDown,
    handleCanvasMouseMove,
    handleCanvasMouseUp,
  } = useCanvasPan();

  const {
    draggedNode,
    handleNodeDragStart,
    handleNodeDrag,
    handleNodeDragEnd,
  } = useNodeDrag(setNodes, zoom, offset, canvasRef);

  // Handle node dragging
  useEffect(() => {
    if (draggedNode) {
      const handleDragEnd = () => {
        handleNodeDragEnd(() => pushState(nodes));
      };

      document.addEventListener("mousemove", handleNodeDrag);
      document.addEventListener("mouseup", handleDragEnd);
      return () => {
        document.removeEventListener("mousemove", handleNodeDrag);
        document.removeEventListener("mouseup", handleDragEnd);
      };
    }
  }, [draggedNode, handleNodeDrag, handleNodeDragEnd, nodes, pushState]);

  // Handle keyboard events for spacebar pan and mouse wheel zoom
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && !editingNode) {
        e.preventDefault();
        setIsSpacePressed(true);
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        setIsSpacePressed(false);
      }
    };

    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.1 : 0.1;
        setZoom((prev) => Math.max(0.3, Math.min(1.5, prev + delta)));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [editingNode, setZoom]);

  const reorganizeLayout = (type) => {
    setLayout(type);
    switch (type) {
      case "tree":
        layoutTree(nodes, setNodes);
        break;
      case "horizontal":
        layoutHorizontal(nodes, setNodes);
        break;
      case "radial":
        layoutRadial(nodes, setNodes);
        break;
      case "grid":
        layoutGrid(nodes, setNodes);
        break;
      default:
        break;
    }
  };

  const handleAddChild = (parentId) => {
    const newNodes = { ...nodes };
    addChildNode(
      newNodes,
      (updatedNodes) => {
        setNodes(updatedNodes);
        pushState(updatedNodes);
      },
      parentId
    );
  };

  const handleDeleteNode = (nodeId) => {
    const newNodes = { ...nodes };
    deleteNode(
      newNodes,
      (updatedNodes) => {
        setNodes(updatedNodes);
        pushState(updatedNodes);
      },
      nodeId,
      setSelectedNode
    );
    if (editingNode === nodeId) {
      setEditingNode(null);
    }
  };

  const handleDuplicateNode = (nodeId) => {
    const newNodes = { ...nodes };
    duplicateNode(
      newNodes,
      (updatedNodes) => {
        setNodes(updatedNodes);
        pushState(updatedNodes);
      },
      nodeId
    );
  };

  const handleUndo = () => {
    const previousState = undo();
    if (previousState) {
      setNodes(previousState);
    }
  };

  const handleRedo = () => {
    const nextState = redo();
    if (nextState) {
      setNodes(nextState);
    }
  };

  const handleNodeSelect = (nodeId) => {
    setSelectedNode(nodeId);
    const node = nodes[nodeId];
    if (node && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      setOffset({
        x: centerX - node.x * zoom,
        y: centerY - node.y * zoom,
      });
    }
  };

  const startEdit = (nodeId) => {
    const node = nodes[nodeId];
    setEditingNode(nodeId);
    setEditForm({
      title: node.title,
      subtitle: node.subtitle || "",
      description: node.description || "",
      priority: node.priority || "medium",
      progress: node.progress || 0,
      tags: node.tags || [],
      color: node.color || null,
      icon: node.icon || null,
    });
  };

  const saveEdit = () => {
    if (!editingNode) return;
    const newNodes = { ...nodes };
    updateNode(
      (updatedNodes) => {
        setNodes(updatedNodes);
        pushState(updatedNodes);
      },
      editingNode,
      {
        title: editForm.title,
        subtitle: editForm.subtitle,
        description: editForm.description,
        priority: editForm.priority,
        progress: editForm.progress,
        tags: editForm.tags,
        color: editForm.color,
        icon: editForm.icon,
      }
    );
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
    const minX = Math.min(...nodeArray.map((n) => n.x)) - 150;
    const minY = Math.min(...nodeArray.map((n) => n.y)) - 100;
    const maxX = Math.max(...nodeArray.map((n) => n.x)) + 150;
    const maxY = Math.max(...nodeArray.map((n) => n.y)) + 100;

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
      y: rect.height / 2 - centerY * newZoom,
    });
  };

  const handleCanvasClick = (e) => {
    if (
      e.target === canvasRef.current ||
      e.target.tagName === "svg" ||
      e.target.tagName === "rect"
    ) {
      if (e.detail === 2) {
        // Double click
        handleFitToScreen();
      }
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(nodes, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tree-dashboard-${
      new Date().toISOString().split("T")[0]
    }.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const importedNodes = JSON.parse(event.target.result);
            setNodes(importedNodes);
          } catch (error) {
            alert("Error importing file. Please check the file format.");
            console.error("Import error:", error);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm("Reset to default layout? This will not delete your nodes.")) {
      reorganizeLayout(layout);
    }
  };

  return (
    <div
      className={`w-full h-screen ${theme.bg} flex flex-col transition-colors duration-200`}
    >
      <Toolbar
        darkMode={darkMode}
        theme={theme}
        layout={layout}
        zoom={zoom}
        isSaving={isSaving}
        nodes={nodes}
        canUndo={canUndo}
        canRedo={canRedo}
        onLayoutChange={reorganizeLayout}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onReset={handleReset}
        onExport={handleExport}
        onImport={handleImport}
        onFitToScreen={handleFitToScreen}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onNodeSelect={handleNodeSelect}
        onOpenAI={() => setShowAIAssistant(true)}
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

      <StatusBar
        theme={theme}
        darkMode={darkMode}
        nodeCount={Object.keys(nodes).length}
      />

      <SmartAIAssistant
        isOpen={showAIAssistant}
        onClose={() => setShowAIAssistant(false)}
        nodes={nodes}
        theme={theme}
        darkMode={darkMode}
        onApplySuggestion={(suggestion) => {
          // Handle AI suggestions
          console.log("AI Suggestion:", suggestion);
        }}
        onCreateNode={(nodeData) => {
          // Create a new node from AI suggestion
          const newId = `node-${Date.now()}-${Math.random()
            .toString(36)
            .substr(2, 9)}`;
          const parentId = nodeData.parentId || "root";
          const parent = nodes[parentId];

          if (parent) {
            const newNode = {
              id: newId,
              title: nodeData.title,
              subtitle: "",
              description: nodeData.description || "",
              x: parent.x + 150 + Math.random() * 100,
              y: parent.y + 150 + Math.random() * 100,
              children: [],
              priority: nodeData.priority || "medium",
              progress: 0,
              tags: nodeData.tags || [],
              color: null,
              icon: null,
              relationships: [],
              dueDate: null,
              completed: false,
            };

            const updatedNodes = {
              ...nodes,
              [newId]: newNode,
              [parentId]: {
                ...parent,
                children: [...(parent.children || []), newId],
              },
            };

            setNodes(updatedNodes);
            pushState(updatedNodes);
          }
        }}
        onUpdateNode={(nodeId, updates) => {
          // Update an existing node from AI suggestion
          const updatedNodes = {
            ...nodes,
            [nodeId]: {
              ...nodes[nodeId],
              ...updates,
            },
          };
          setNodes(updatedNodes);
          pushState(updatedNodes);
        }}
        canvasRef={canvasRef}
      />
    </div>
  );
};

export default TreeDashboard;
