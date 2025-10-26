/**
 * Generate a unique ID for new nodes
 */
export const generateNodeId = () => {
  return `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Calculate the total number of descendants for a node
 */
export const countDescendants = (nodes, nodeId) => {
  const node = nodes[nodeId];
  if (!node || !node.children || node.children.length === 0) {
    return 0;
  }

  let count = node.children.length;
  node.children.forEach(childId => {
    count += countDescendants(nodes, childId);
  });

  return count;
};

/**
 * Get all ancestor IDs for a node
 */
export const getAncestors = (nodes, nodeId) => {
  const ancestors = [];
  
  const findParent = (targetId) => {
    for (const [id, node] of Object.entries(nodes)) {
      if (node.children && node.children.includes(targetId)) {
        ancestors.unshift(id);
        findParent(id);
        break;
      }
    }
  };

  findParent(nodeId);
  return ancestors;
};

/**
 * Get all descendant IDs for a node
 */
export const getDescendants = (nodes, nodeId) => {
  const descendants = [];
  const node = nodes[nodeId];

  if (!node || !node.children) {
    return descendants;
  }

  const traverse = (id) => {
    const currentNode = nodes[id];
    if (currentNode && currentNode.children) {
      currentNode.children.forEach(childId => {
        descendants.push(childId);
        traverse(childId);
      });
    }
  };

  traverse(nodeId);
  return descendants;
};

/**
 * Calculate the depth of a node in the tree
 */
export const getNodeDepth = (nodes, nodeId) => {
  return getAncestors(nodes, nodeId).length;
};

/**
 * Get the maximum depth of the tree
 */
export const getMaxDepth = (nodes, rootId = 'root') => {
  const calculateDepth = (nodeId, currentDepth = 0) => {
    const node = nodes[nodeId];
    if (!node || !node.children || node.children.length === 0) {
      return currentDepth;
    }

    const childDepths = node.children.map(childId => 
      calculateDepth(childId, currentDepth + 1)
    );

    return Math.max(...childDepths);
  };

  return calculateDepth(rootId);
};

/**
 * Validate node data structure
 */
export const validateNode = (node) => {
  if (!node || typeof node !== 'object') {
    return false;
  }

  const requiredFields = ['id', 'title', 'x', 'y'];
  const hasRequiredFields = requiredFields.every(field => field in node);

  if (!hasRequiredFields) {
    return false;
  }

  if (node.children && !Array.isArray(node.children)) {
    return false;
  }

  return true;
};

/**
 * Validate entire nodes object
 */
export const validateNodes = (nodes) => {
  if (!nodes || typeof nodes !== 'object') {
    return false;
  }

  if (!nodes.root) {
    return false;
  }

  return Object.values(nodes).every(validateNode);
};

/**
 * Calculate bounding box for all nodes
 */
export const getBoundingBox = (nodes) => {
  const nodeArray = Object.values(nodes);
  
  if (nodeArray.length === 0) {
    return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 };
  }

  const minX = Math.min(...nodeArray.map(n => n.x));
  const minY = Math.min(...nodeArray.map(n => n.y));
  const maxX = Math.max(...nodeArray.map(n => n.x));
  const maxY = Math.max(...nodeArray.map(n => n.y));

  return {
    minX,
    minY,
    maxX,
    maxY,
    width: maxX - minX,
    height: maxY - minY
  };
};

/**
 * Center all nodes in the viewport
 */
export const centerNodes = (nodes, viewportWidth, viewportHeight) => {
  const bbox = getBoundingBox(nodes);
  const centerX = viewportWidth / 2;
  const centerY = viewportHeight / 2;
  const bboxCenterX = bbox.minX + bbox.width / 2;
  const bboxCenterY = bbox.minY + bbox.height / 2;
  
  const offsetX = centerX - bboxCenterX;
  const offsetY = centerY - bboxCenterY;

  return {
    x: offsetX,
    y: offsetY
  };
};

/**
 * Search nodes by title or subtitle
 */
export const searchNodes = (nodes, query) => {
  const lowerQuery = query.toLowerCase();
  
  return Object.values(nodes).filter(node => {
    const titleMatch = node.title.toLowerCase().includes(lowerQuery);
    const subtitleMatch = node.subtitle?.toLowerCase().includes(lowerQuery);
    return titleMatch || subtitleMatch;
  });
};

/**
 * Get nodes by priority
 */
export const getNodesByPriority = (nodes, priority) => {
  return Object.values(nodes).filter(node => node.priority === priority);
};

/**
 * Calculate statistics about the tree
 */
export const getTreeStats = (nodes) => {
  const nodeArray = Object.values(nodes);
  const totalNodes = nodeArray.length;
  const maxDepth = getMaxDepth(nodes);
  
  const priorityCounts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0
  };

  nodeArray.forEach(node => {
    if (node.priority in priorityCounts) {
      priorityCounts[node.priority]++;
    }
  });

  const leafNodes = nodeArray.filter(
    node => !node.children || node.children.length === 0
  ).length;

  return {
    totalNodes,
    maxDepth,
    leafNodes,
    priorityCounts
  };
};

/**
 * Format date for export filename
 */
export const formatDateForFilename = (date = new Date()) => {
  return date.toISOString().split('T')[0];
};

/**
 * Deep clone nodes object
 */
export const cloneNodes = (nodes) => {
  return JSON.parse(JSON.stringify(nodes));
};
