import React from 'react';
import SearchBar from './SearchBar';
import {
  LayoutGrid,
  LayoutList,
  Maximize2,
  Sun,
  Moon,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  Upload,
  Grid3x3,
  Maximize,
  Undo,
  Redo,
  Sparkles
} from 'lucide-react';

const Toolbar = ({
  darkMode,
  theme,
  layout,
  zoom,
  isSaving,
  nodes,
  canUndo,
  canRedo,
  onLayoutChange,
  onZoomIn,
  onZoomOut,
  onToggleDarkMode,
  onReset,
  onExport,
  onImport,
  onFitToScreen,
  onUndo,
  onRedo,
  onNodeSelect,
  onOpenAI
}) => {
  return (
    <div className={`${theme.cardBg} ${theme.border} border-b px-6 py-4 flex items-center justify-between transition-colors backdrop-blur-xl bg-opacity-95`}
         style={{ boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)' }}>
      <div className="flex items-center gap-6">
        <div>
          <h1 className={`text-2xl font-bold ${theme.text} bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}>
            Business System Editor
          </h1>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onLayoutChange('tree')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all font-medium ${
              layout === 'tree'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                : `${theme.cardBg} ${theme.text} ${theme.hover} border ${theme.border}`
            }`}
            title="Tree Layout"
          >
            <LayoutGrid size={18} />
            <span>Tree</span>
          </button>
          <button
            onClick={() => onLayoutChange('horizontal')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all font-medium ${
              layout === 'horizontal'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                : `${theme.cardBg} ${theme.text} ${theme.hover} border ${theme.border}`
            }`}
            title="Horizontal Layout"
          >
            <LayoutList size={18} />
            <span>Horizontal</span>
          </button>
          <button
            onClick={() => onLayoutChange('radial')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all font-medium ${
              layout === 'radial'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                : `${theme.cardBg} ${theme.text} ${theme.hover} border ${theme.border}`
            }`}
            title="Radial Layout"
          >
            <Maximize2 size={18} />
            <span>Radial</span>
          </button>
          <button
            onClick={() => onLayoutChange('grid')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all font-medium ${
              layout === 'grid'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                : `${theme.cardBg} ${theme.text} ${theme.hover} border ${theme.border}`
            }`}
            title="Grid Layout"
          >
            <Grid3x3 size={18} />
            <span>Grid</span>
          </button>
        </div>

        {/* Search Bar */}
        <SearchBar
          nodes={nodes}
          theme={theme}
          darkMode={darkMode}
          onNodeSelect={onNodeSelect}
          className="w-80"
        />

        {/* Auto-save indicator */}
        <div className="flex items-center min-w-[120px]">
          {isSaving ? (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${theme.accent} border ${theme.border} animate-in fade-in slide-in-from-left-2 duration-200`}>
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className={`text-xs ${theme.textSecondary} font-medium`}>
                Auto-saving...
              </span>
            </div>
          ) : (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${theme.accent} border ${theme.border} opacity-0 transition-opacity duration-200`}>
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
              <span className={`text-xs ${theme.textSecondary} font-medium`}>
                Saved
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${theme.border} ${theme.cardBg}`}>
          <button
            onClick={onZoomOut}
            className={`p-1.5 ${theme.hover} rounded-lg transition-all hover:scale-110`}
            title="Zoom Out"
          >
            <ZoomOut size={18} className={theme.text} />
          </button>
          <span className={`${theme.text} font-semibold w-14 text-center text-sm`}>
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={onZoomIn}
            className={`p-1.5 ${theme.hover} rounded-lg transition-all hover:scale-110`}
            title="Zoom In"
          >
            <ZoomIn size={18} className={theme.text} />
          </button>
        </div>

        <button
          onClick={onFitToScreen}
          className={`p-2.5 ${theme.cardBg} ${theme.hover} rounded-xl transition-all border ${theme.border} hover:scale-110`}
          title="Fit to Screen (or Double-click canvas)"
        >
          <Maximize size={20} className={theme.text} />
        </button>

        <button
          onClick={onReset}
          className={`p-2.5 ${theme.cardBg} ${theme.hover} rounded-xl transition-all border ${theme.border} hover:scale-110`}
          title="Reset Layout"
        >
          <RotateCcw size={20} className={theme.text} />
        </button>

        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={`p-2.5 rounded-xl transition-all border ${theme.border} hover:scale-110 ${
            canUndo 
              ? `${theme.cardBg} ${theme.hover}` 
              : 'opacity-50 cursor-not-allowed bg-gray-200'
          }`}
          title="Undo"
        >
          <Undo size={20} className={canUndo ? theme.text : 'text-gray-400'} />
        </button>

        <button
          onClick={onRedo}
          disabled={!canRedo}
          className={`p-2.5 rounded-xl transition-all border ${theme.border} hover:scale-110 ${
            canRedo 
              ? `${theme.cardBg} ${theme.hover}` 
              : 'opacity-50 cursor-not-allowed bg-gray-200'
          }`}
          title="Redo"
        >
          <Redo size={20} className={canRedo ? theme.text : 'text-gray-400'} />
        </button>

        <div className={`w-px h-8 ${theme.border} bg-current opacity-20`}></div>

        <button
          onClick={onOpenAI}
          className={`p-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl transition-all border border-purple-500 hover:scale-110 shadow-lg`}
          title="AI Assistant"
        >
          <Sparkles size={20} />
        </button>

        <div className={`w-px h-8 ${theme.border} bg-current opacity-20`}></div>

        <button
          onClick={onExport}
          className={`p-2.5 ${theme.cardBg} ${theme.hover} rounded-xl transition-all border ${theme.border} hover:scale-110`}
          title="Export Data"
        >
          <Download size={20} className={theme.text} />
        </button>

        <button
          onClick={onImport}
          className={`p-2.5 ${theme.cardBg} ${theme.hover} rounded-xl transition-all border ${theme.border} hover:scale-110`}
          title="Import Data"
        >
          <Upload size={20} className={theme.text} />
        </button>

        <div className={`w-px h-8 ${theme.border} bg-current opacity-20`}></div>

        <button
          onClick={onToggleDarkMode}
          className={`p-2.5 rounded-xl transition-all border ${theme.border} hover:scale-110 ${
            darkMode 
              ? 'bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600' 
              : 'bg-gradient-to-br from-slate-700 to-slate-900 hover:from-slate-800 hover:to-black'
          }`}
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {darkMode ? (
            <Sun size={20} className="text-white" />
          ) : (
            <Moon size={20} className="text-white" />
          )}
        </button>
      </div>
    </div>
  );
};

export default React.memo(Toolbar);
