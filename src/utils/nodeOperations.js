export const addChildNode = (nodes, setNodes, parentId) => {
  const newId = `node-${Date.now()}`;
  const parent = nodes[parentId];
  
  const newNode = {
    id: newId,
    title: 'New Node',
    subtitle: 'Edit to customize',
    x: parent.x + 200,
    y: parent.y + 200,
    children: [],
    priority: 'medium'
  };

  setNodes(prev => ({
    ...prev,
    [newId]: newNode,
    [parentId]: {
      ...prev[parentId],
      children: [...prev[parentId].children, newId]
    }
  }));
};

export const deleteNode = (nodes, setNodes, nodeId, setSelectedNode) => {
  if (nodeId === 'root') return;

  setNodes(prev => {
    const newNodes = { ...prev };

    Object.keys(newNodes).forEach(key => {
      if (newNodes[key].children?.includes(nodeId)) {
        newNodes[key].children = newNodes[key].children.filter(id => id !== nodeId);
      }
    });

    const deleteRecursive = (id) => {
      const node = newNodes[id];
      if (node?.children) {
        node.children.forEach(childId => deleteRecursive(childId));
      }
      delete newNodes[id];
    };

    deleteRecursive(nodeId);
    return newNodes;
  });

  setSelectedNode(null);
};

export const updateNode = (setNodes, nodeId, updates) => {
  setNodes(prev => ({
    ...prev,
    [nodeId]: {
      ...prev[nodeId],
      ...updates
    }
  }));
};

export const duplicateNode = (nodes, setNodes, nodeId) => {
  const node = nodes[nodeId];
  if (!node) return null;

  const newNodes = { ...nodes };
  const duplicatedIdsMap = new Map(); // Map original ID to new duplicated ID

  const recursiveDuplicate = (originalId, parentNewId = null) => {
    const originalNode = newNodes[originalId];
    if (!originalNode) return;

    const newId = `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    duplicatedIdsMap.set(originalId, newId);

    const duplicatedNode = {
      ...originalNode,
      id: newId,
      title: originalNode.title.includes('(Copy)') ? originalNode.title : `${originalNode.title} (Copy)`,
      x: originalNode.x + 50, // Offset for visibility
      y: originalNode.y + 50,
      children: [] // Will be populated by recursive calls
    };

    newNodes[newId] = duplicatedNode;

    if (parentNewId) {
      newNodes[parentNewId].children.push(newId);
    }

    // Recursively duplicate children
    if (originalNode.children && originalNode.children.length > 0) {
      originalNode.children.forEach(childId => {
        recursiveDuplicate(childId, newId);
      });
    }
  };

  recursiveDuplicate(nodeId);
  setNodes(newNodes);
  return duplicatedIdsMap.get(nodeId); // Return the new ID of the duplicated root
};
