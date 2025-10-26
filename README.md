# Tree-Based Business Dashboard

A modern, interactive tree-based dashboard for visualizing and managing your business systems with auto-save functionality.

## Features

✨ **Core Features:**
- 🌳 Multiple layout algorithms (Tree, Horizontal, Radial, Grid)
- 🎨 Dark/Light theme support
- 💾 Auto-save to localStorage (saves every 500ms)
- 🔍 Zoom and pan controls
- 📱 Responsive design with Tailwind CSS
- 🎯 Priority-based color coding
- ✏️ Inline node editing
- ➕ Add, delete, and duplicate nodes
- 📤 Export/Import data as JSON
- 🎭 Smooth animations and transitions

## Project Structure

```
src/
├── components/
│   ├── TreeDashboard.jsx    # Main dashboard component
│   ├── Canvas.jsx            # Canvas with connections
│   ├── Node.jsx              # Individual node component
│   ├── Toolbar.jsx           # Top toolbar with controls
│   └── StatusBar.jsx         # Bottom status bar
├── hooks/
│   ├── useLocalStorage.js    # Auto-save hook
│   ├── useCanvasPan.js       # Canvas panning logic
│   └── useNodeDrag.js        # Node dragging logic
├── utils/
│   ├── layoutAlgorithms.js   # Layout calculations
│   └── nodeOperations.js     # Node CRUD operations
├── constants/
│   ├── defaultNodes.js       # Initial node data
│   └── theme.js              # Theme configuration
├── App.jsx                   # Root component
├── main.jsx                  # Entry point
└── index.css                 # Global styles
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

### Controls

- **Drag Nodes**: Click and drag any node to reposition
- **Pan Canvas**: Click and drag on empty space
- **Zoom**: Use zoom buttons or mouse wheel
- **Edit Node**: Click the edit button on any node
- **Add Child**: Click the plus button to add a child node
- **Delete Node**: Click the trash button (root node cannot be deleted)
- **Duplicate Node**: Click the copy button to duplicate a node

### Layouts

- **Tree**: Hierarchical top-down layout
- **Horizontal**: Left-to-right layout
- **Radial**: Circular layout from center
- **Grid**: Organized grid layout

### Data Persistence

All changes are automatically saved to localStorage:
- Node positions
- Node content (title, subtitle, priority)
- Theme preference (dark/light)
- Zoom level
- Layout preference

Data persists across browser sessions and page refreshes.

### Export/Import

- **Export**: Download your current dashboard as JSON
- **Import**: Load a previously exported JSON file

## Customization

### Adding New Nodes

Nodes have the following structure:

```javascript
{
  id: 'unique-id',
  title: 'Node Title',
  subtitle: 'Optional subtitle',
  x: 100,
  y: 200,
  children: ['child-id-1', 'child-id-2'],
  priority: 'critical' | 'high' | 'medium' | 'low'
}
```

### Priority Colors

- 🔴 **Critical**: Red
- 🟠 **High**: Orange
- 🟢 **Medium**: Green
- ⚪ **Low**: Gray

### Modifying Default Nodes

Edit `src/constants/defaultNodes.js` to change the initial dashboard structure.

### Theme Customization

Modify `src/constants/theme.js` to customize colors and styles.

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **localStorage** - Data persistence

## Performance Optimizations

- React.memo for component memoization
- useCallback for function memoization
- Debounced auto-save (500ms)
- Optimized re-renders
- Efficient layout algorithms

## Browser Support

Works on all modern browsers that support:
- ES6+
- localStorage
- SVG

## License

MIT
