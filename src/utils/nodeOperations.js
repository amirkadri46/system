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

  const newId = `node-${Date.now()}`;
  const newNode = {
    ...node,
    id: newId,
    title: `${node.title} (Copy)`,
    x: node.x + 50,
    y: node.y + 50,
    children: []
  };

  setNodes(prev => ({
    ...prev,
    [newId]: newNode
  }));

  return newId;
};
