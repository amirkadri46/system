# Architecture Documentation

## Overview

This is a modular, component-based React application for creating and managing tree-based business dashboards with automatic data persistence.

## Core Architecture Principles

### 1. Separation of Concerns
- **Components**: UI rendering and user interactions
- **Hooks**: Reusable stateful logic
- **Utils**: Pure functions for calculations and operations
- **Constants**: Configuration and default data

### 2. Data Flow
```
localStorage ↔ useLocalStorage Hook ↔ TreeDashboard State ↔ Child Components
```

### 3. State Management
- Local state with React hooks
- Persistent state via localStorage
- Auto-save with debouncing (500ms)

## Component Hierarchy

```
App
└── TreeDashboard (Main Container)
    ├── Toolbar
    │   ├── Layout Controls
    │   ├── Zoom Controls
    │   └── Theme Toggle
    ├── Canvas
    │   ├── SVG Connections
    │   └── Node[] (Multiple Nodes)
    │       ├── Node Content
    │       └── Node Actions
    └── StatusBar
        ├── Instructions
        └── Priority Legend
```

## Key Components

### TreeDashboard.jsx
**Purpose**: Main orchestrator component
**Responsibilities**:
- Manages global state (nodes, theme, layout, zoom)
- Coordinates between child components
- Handles data persistence
- Manages node operations (CRUD)

**State**:
- `nodes`: Object map of all nodes
- `darkMode`: Boolean for theme
- `layout`: Current layout type
- `zoom`: Current zoom level
- `selectedNode`: Currently selected node ID
- `editingNode`: Node being edited
- `editForm`: Form data for editing

### Canvas.jsx
**Purpose**: Rendering surface for nodes and connections
**Responsibilities**:
- Renders SVG connections between nodes
- Handles pan interactions
- Provides coordinate system for nodes

**Features**:
- Grid background pattern
- Curved connection lines
- Smooth transitions

### Node.jsx
**Purpose**: Individual node representation
**Responsibilities**:
- Display node content
- Handle node-specific interactions
- Render edit mode

**Props**:
- `node`: Node data
- `isSelected`: Selection state
- `isEditing`: Edit mode state
- Event handlers for all actions

### Toolbar.jsx
**Purpose**: Top control panel
**Responsibilities**:
- Layout switching
- Zoom controls
- Theme toggle
- Import/Export
- Reset functionality

### StatusBar.jsx
**Purpose**: Bottom information panel
**Responsibilities**:
- Display usage instructions
- Show priority legend
- Display node count

## Custom Hooks

### useLocalStorage
**Purpose**: Persistent state management
**Features**:
- Auto-save with debouncing
- Error handling
- Save status indicator
- Clear storage function

**Usage**:
```javascript
const [value, setValue, { isSaving, clearStorage }] = useLocalStorage(key, defaultValue);
```

### useCanvasPan
**Purpose**: Canvas panning logic
**Features**:
- Mouse-based panning
- Pan state management
- Reset functionality

**Returns**:
- `offset`: Current pan offset
- `isPanning`: Panning state
- Event handlers

### useNodeDrag
**Purpose**: Node dragging logic
**Features**:
- Smooth dragging
- Boundary constraints
- Drag offset calculation

**Returns**:
- `draggedNode`: Currently dragged node
- Event handlers

## Utility Functions

### layoutAlgorithms.js

#### layoutTree()
Hierarchical top-down layout
- Centers root node
- Distributes children evenly
- Maintains consistent spacing

#### layoutHorizontal()
Left-to-right layout
- Levels progress horizontally
- Vertical distribution of siblings

#### layoutRadial()
Circular layout from center
- Root at center
- Children in concentric circles
- Angular distribution

#### layoutGrid()
Organized grid layout
- Calculates optimal grid dimensions
- Even spacing

### nodeOperations.js

#### addChildNode()
Creates and links new child node
- Generates unique ID
- Positions near parent
- Updates parent's children array

#### deleteNode()
Recursively removes node and descendants
- Removes from parent's children
- Deletes all descendants
- Updates selection state

#### updateNode()
Updates node properties
- Merges new properties
- Triggers re-render

#### duplicateNode()
Creates copy of node
- New unique ID
- Offset position
- No children copied

## Data Structure

### Node Object
```javascript
{
  id: string,           // Unique identifier
  title: string,        // Display title
  subtitle: string,     // Optional subtitle
  x: number,           // X coordinate
  y: number,           // Y coordinate
  children: string[],  // Array of child node IDs
  priority: string     // 'critical' | 'high' | 'medium' | 'low'
}
```

### Nodes State
```javascript
{
  [nodeId]: NodeObject,
  // ... more nodes
}
```

## Performance Optimizations

### 1. Memoization
- `React.memo()` on all components
- `useCallback()` for event handlers
- Prevents unnecessary re-renders

### 2. Debouncing
- Auto-save debounced to 500ms
- Reduces localStorage writes

### 3. Efficient Updates
- Immutable state updates
- Targeted re-renders
- Optimized layout calculations

### 4. Event Handling
- Event delegation where possible
- Cleanup of event listeners
- Proper dependency arrays

## Styling Strategy

### Tailwind CSS
- Utility-first approach
- Responsive design
- Dark/Light theme support

### Theme System
- Centralized theme constants
- Dynamic class application
- Smooth transitions

### Color Coding
- Priority-based border colors
- Consistent color palette
- Accessibility considerations

## Data Persistence

### Storage Keys
- `tree-dashboard-nodes`: Node data
- `tree-dashboard-darkMode`: Theme preference
- `tree-dashboard-layout`: Layout type
- `tree-dashboard-zoom`: Zoom level

### Auto-Save Flow
1. State changes
2. 500ms debounce timer starts
3. Timer completes
4. Data serialized to JSON
5. Saved to localStorage
6. Save indicator shown briefly

### Import/Export
- JSON format
- Date-stamped filenames
- Error handling for invalid data

## Extension Points

### Adding New Layouts
1. Create layout function in `layoutAlgorithms.js`
2. Add button in `Toolbar.jsx`
3. Add case in `reorganizeLayout()` switch

### Adding Node Properties
1. Update Node structure in `defaultNodes.js`
2. Add form fields in `Node.jsx` edit mode
3. Update `editForm` state structure

### Custom Themes
1. Add theme object in `theme.js`
2. Update theme selector logic
3. Add theme toggle option

## Testing Considerations

### Unit Tests
- Utility functions (pure functions)
- Layout algorithms
- Node operations

### Integration Tests
- Component interactions
- State management
- Data persistence

### E2E Tests
- User workflows
- Import/Export
- Layout switching

## Browser Compatibility

### Required Features
- ES6+ (arrow functions, destructuring, etc.)
- localStorage API
- SVG support
- CSS Grid/Flexbox

### Tested Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

### Potential Features
- Undo/Redo functionality
- Node search/filter
- Collaborative editing
- Custom node templates
- Animation presets
- Keyboard shortcuts
- Touch gestures
- Node grouping
- Connection labels
- Mini-map navigation

### Performance Improvements
- Virtual rendering for large trees
- Web Workers for layout calculations
- IndexedDB for large datasets
- Canvas rendering for connections
