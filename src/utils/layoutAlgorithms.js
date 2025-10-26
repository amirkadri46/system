export const layoutTree = (nodes, setNodes, rootId = 'root') => {
  const layout = (nodeId, level = 0, index = 0, siblingsCount = 1) => {
    const node = nodes[nodeId];
    if (!node) return;

    const baseX = 650;
    const baseY = 100;
    const levelGap = 200;
    const siblingGap = 250;
    const totalWidth = (siblingsCount - 1) * siblingGap;
    const startX = baseX - totalWidth / 2;

    setNodes(prev => ({
      ...prev,
      [nodeId]: {
        ...prev[nodeId],
        x: startX + index * siblingGap,
        y: baseY + level * levelGap
      }
    }));

    if (node.children) {
      node.children.forEach((childId, idx) => {
        layout(childId, level + 1, idx, node.children.length);
      });
    }
  };

  layout(rootId);
};

export const layoutHorizontal = (nodes, setNodes, rootId = 'root') => {
  const layout = (nodeId, level = 0, index = 0, siblingsCount = 1) => {
    const node = nodes[nodeId];
    if (!node) return;

    const baseX = 150;
    const baseY = 450;
    const levelGap = 300;
    const siblingGap = 150;
    const totalHeight = (siblingsCount - 1) * siblingGap;
    const startY = baseY - totalHeight / 2;

    setNodes(prev => ({
      ...prev,
      [nodeId]: {
        ...prev[nodeId],
        x: baseX + level * levelGap,
        y: startY + index * siblingGap
      }
    }));

    if (node.children) {
      node.children.forEach((childId, idx) => {
        layout(childId, level + 1, idx, node.children.length);
      });
    }
  };

  layout(rootId);
};

export const layoutRadial = (nodes, setNodes, rootId = 'root') => {
  const layout = (nodeId, level = 0, angleStart = 0, angleEnd = 360) => {
    const node = nodes[nodeId];
    if (!node) return;

    const centerX = 700;
    const centerY = 450;
    const radius = 200 + level * 200;

    if (level === 0) {
      setNodes(prev => ({
        ...prev,
        [nodeId]: { ...prev[nodeId], x: centerX, y: centerY }
      }));
    } else {
      const angle = (angleStart + angleEnd) / 2;
      const rad = (angle * Math.PI) / 180;
      const x = centerX + radius * Math.cos(rad);
      const y = centerY + radius * Math.sin(rad);

      setNodes(prev => ({
        ...prev,
        [nodeId]: { ...prev[nodeId], x, y }
      }));
    }

    if (node.children && node.children.length > 0) {
      const angleStep = (angleEnd - angleStart) / node.children.length;
      node.children.forEach((childId, idx) => {
        const childAngleStart = angleStart + idx * angleStep;
        const childAngleEnd = angleStart + (idx + 1) * angleStep;
        layout(childId, level + 1, childAngleStart, childAngleEnd);
      });
    }
  };

  layout(rootId);
};

export const layoutGrid = (nodes, setNodes) => {
  const nodeIds = Object.keys(nodes);
  const cols = Math.ceil(Math.sqrt(nodeIds.length));
  const spacing = 300;
  const startX = 200;
  const startY = 200;

  nodeIds.forEach((nodeId, index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;

    setNodes(prev => ({
      ...prev,
      [nodeId]: {
        ...prev[nodeId],
        x: startX + col * spacing,
        y: startY + row * spacing
      }
    }));
  });
};
