import React from 'react';
import { GripVertical, Edit2, Plus, Trash2, Copy } from 'lucide-react';
import { PRIORITY_COLORS } from '../constants/theme';
import DescriptionDisplay from './DescriptionDisplay';

const Node = ({
  node,
  darkMode,
  theme,
  isSelected,
  isEditing,
  editForm,
  zoom,
  offset,
  onDragStart,
  onSelect,
  onEdit,
  onSaveEdit,
  onEditFormChange,
  onAddChild,
  onDelete,
  onDuplicate
}) => {
  const color = PRIORITY_COLORS[node.priority]?.[darkMode ? 'dark' : 'light'] || '#3B82F6';

  return (
    <div
      className={`absolute ${isSelected ? 'z-50' : 'z-10'}`}
      style={{
        left: node.x * zoom + offset.x - 128, // Half of node width (256px / 2)
        top: node.y * zoom + offset.y - 100,  // Approximate half height
        transform: `scale(${zoom})`,
        transformOrigin: '128px 100px', // Fixed origin point
        willChange: 'transform',
        transition: 'none'
      }}
      onMouseDown={(e) => {
        onDragStart(e, node.id, node);
        onSelect(node.id);
      }}
    >
      <div
        className={`w-64 rounded-2xl shadow-2xl border-2 cursor-move backdrop-blur-sm ${
          isSelected ? 'ring-4 ring-blue-500 ring-opacity-50 shadow-blue-500/20' : ''
        } ${darkMode ? 'bg-slate-800/95' : 'bg-white/95'}`}
        style={{ 
          borderColor: node.color || color,
          boxShadow: isSelected 
            ? `0 20px 50px -12px ${color}40, 0 0 0 4px ${color}20`
            : `0 10px 30px -5px ${color}30`,
          transition: 'box-shadow 0.2s'
        }}
      >
        {isEditing ? (
          <div className="p-5 space-y-3 max-h-96 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => onEditFormChange({ ...editForm, title: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border-2 ${theme.border} ${
                darkMode ? 'bg-slate-700/80 text-white' : 'bg-white text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
              placeholder="Title"
              autoFocus
            />
            <input
              type="text"
              value={editForm.subtitle}
              onChange={(e) => onEditFormChange({ ...editForm, subtitle: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border-2 ${theme.border} ${
                darkMode ? 'bg-slate-700/80 text-white' : 'bg-white text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
              placeholder="Subtitle"
            />
            <textarea
              value={editForm.description || ''}
              onChange={(e) => onEditFormChange({ ...editForm, description: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border-2 ${theme.border} ${
                darkMode ? 'bg-slate-700/80 text-white' : 'bg-white text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none`}
              placeholder="Description..."
              rows={3}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editForm.priority}
                onChange={(e) => onEditFormChange({ ...editForm, priority: e.target.value })}
                className={`px-4 py-2.5 rounded-xl border-2 ${theme.border} ${
                  darkMode ? 'bg-slate-700/80 text-white' : 'bg-white text-gray-900'
                } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
              >
                <option value="critical">🔴 Critical</option>
                <option value="high">🟠 High</option>
                <option value="medium">🟢 Medium</option>
                <option value="low">⚪ Low</option>
              </select>
              <input
                type="range"
                min="0"
                max="100"
                value={editForm.progress || 0}
                onChange={(e) => onEditFormChange({ ...editForm, progress: parseInt(e.target.value) })}
                className="w-full"
                title={`Progress: ${editForm.progress || 0}%`}
              />
            </div>
            <input
              type="text"
              value={editForm.tags?.join(', ') || ''}
              onChange={(e) => onEditFormChange({ 
                ...editForm, 
                tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
              })}
              className={`w-full px-4 py-2.5 rounded-xl border-2 ${theme.border} ${
                darkMode ? 'bg-slate-700/80 text-white' : 'bg-white text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
              placeholder="Tags (comma separated)"
            />
            <button
              onClick={onSaveEdit}
              className="w-full px-4 py-2.5 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-xl flex items-center justify-center gap-2 transition-all font-semibold shadow-lg hover:shadow-xl"
            >
              <Edit2 size={16} />
              Save Changes
            </button>
          </div>
        ) : (
          <div className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 pr-3 min-w-0 overflow-hidden">
                <div className="flex items-center gap-2 mb-2">
                  {node.icon && <span className="text-lg">{node.icon}</span>}
                  <div className={`font-bold text-lg ${theme.text} leading-tight`}>
                    {node.title}
                  </div>
                </div>
                {node.subtitle && (
                  <div className={`${theme.textSecondary} text-sm leading-relaxed mb-2`}>
                    {node.subtitle}
                  </div>
                )}
                {node.description && (
                  <div className="node-description max-w-full">
                    <DescriptionDisplay 
                      description={node.description}
                      theme={theme}
                      maxLength={150}
                    />
                  </div>
                )}
                {(node.progress > 0 || node.completed) && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs ${theme.textSecondary}`}>Progress</span>
                      <span className={`text-xs ${theme.text} font-medium`}>
                        {node.completed ? '✅ Complete' : `${node.progress || 0}%`}
                      </span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${theme.accent}`}>
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 transition-all duration-300"
                        style={{ width: `${node.completed ? 100 : (node.progress || 0)}%` }}
                      />
                    </div>
                  </div>
                )}
                {node.tags && node.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {node.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className={`px-2 py-1 rounded-full text-xs ${theme.accent} ${theme.textSecondary} border ${theme.border}`}
                      >
                        {tag}
                      </span>
                    ))}
                    {node.tags.length > 3 && (
                      <span className={`px-2 py-1 text-xs ${theme.textSecondary}`}>
                        +{node.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <GripVertical
                size={22}
                className={`${theme.textSecondary} cursor-grab flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity`}
              />
            </div>
            <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => onEdit(node.id)}
                className="flex-1 px-3 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-xl transition-colors flex items-center justify-center shadow-md hover:shadow-lg"
                title="Edit"
              >
                <Edit2 size={15} />
              </button>
              <button
                onClick={() => onAddChild(node.id)}
                className="flex-1 px-3 py-2.5 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-xl transition-colors flex items-center justify-center shadow-md hover:shadow-lg"
                title="Add Child"
              >
                <Plus size={15} />
              </button>
              <button
                onClick={() => onDuplicate(node.id)}
                className="flex-1 px-3 py-2.5 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white rounded-xl transition-colors flex items-center justify-center shadow-md hover:shadow-lg"
                title="Duplicate"
              >
                <Copy size={15} />
              </button>
              {node.id !== 'root' && (
                <button
                  onClick={() => onDelete(node.id)}
                  className="flex-1 px-3 py-2.5 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white rounded-xl transition-colors flex items-center justify-center shadow-md hover:shadow-lg"
                  title="Delete"
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(Node);
