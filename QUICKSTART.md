# Quick Start Guide

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

## First Steps

### 1. Explore the Default Dashboard
- The dashboard loads with a pre-configured business system
- Try dragging nodes around
- Pan the canvas by dragging empty space
- Use zoom controls in the toolbar

### 2. Edit a Node
1. Click the **Edit** button (blue) on any node
2. Modify the title, subtitle, or priority
3. Click **Save Changes**
4. Changes are auto-saved to localStorage

### 3. Add New Nodes
1. Click the **Plus** button (green) on any node
2. A new child node appears
3. Edit it to customize

### 4. Try Different Layouts
- **Tree**: Traditional hierarchical view
- **Horizontal**: Left-to-right flow
- **Radial**: Circular arrangement
- **Grid**: Organized grid

### 5. Customize Theme
- Click the **Sun/Moon** icon to toggle dark/light mode
- Your preference is saved automatically

## Common Tasks

### Creating a New Business System

1. Delete unwanted nodes (except root)
2. Edit root node with your main goal
3. Add child nodes for major areas
4. Continue building the hierarchy

### Organizing Your Dashboard

1. Choose a layout that fits your workflow
2. Manually adjust node positions by dragging
3. Use zoom to focus on specific areas
4. Pan to navigate large dashboards

### Backing Up Your Data

1. Click the **Download** icon in toolbar
2. Save the JSON file
3. To restore: Click **Upload** icon and select the file

### Sharing Your Dashboard

1. Export as JSON
2. Share the file with team members
3. They can import it into their dashboard

## Keyboard Shortcuts

Currently, the app uses mouse/touch interactions. Keyboard shortcuts can be added in future versions.

## Tips & Tricks

### Efficient Node Management
- Use **Duplicate** to quickly create similar nodes
- Delete nodes you no longer need
- Use priority colors to visualize importance

### Layout Strategies
- **Tree**: Best for clear hierarchies
- **Horizontal**: Good for process flows
- **Radial**: Great for showing relationships
- **Grid**: Useful for equal-weight items

### Performance
- The app handles hundreds of nodes efficiently
- Auto-save is debounced to prevent lag
- All data is stored locally (no server needed)

### Data Persistence
- Everything saves automatically
- Data persists across browser sessions
- Clear browser data to reset

## Troubleshooting

### Nodes Disappear
- Check zoom level (might be zoomed out too far)
- Try resetting the layout
- Check browser console for errors

### Can't Edit Nodes
- Make sure you're clicking the edit button
- Check if another node is being edited
- Refresh the page if stuck

### Import Fails
- Ensure JSON file is valid
- Check file was exported from this app
- Try exporting current state first to see format

### Performance Issues
- Reduce number of nodes
- Close other browser tabs
- Clear browser cache

## Next Steps

1. Read [README.md](README.md) for full feature list
2. Check [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
3. Customize default nodes in `src/constants/defaultNodes.js`
4. Modify theme in `src/constants/theme.js`

## Support

For issues or questions:
1. Check existing documentation
2. Review code comments
3. Open an issue on GitHub (if applicable)

## Building for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` directory.
