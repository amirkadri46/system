import React, { useState, useMemo } from 'react';
import { Search, X, Filter } from 'lucide-react';
import { PRIORITY_COLORS } from '../constants/theme';

const SearchBar = ({ 
  nodes, 
  theme, 
  darkMode, 
  onNodeSelect, 
  onFilterChange,
  className = '' 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Get all unique tags from nodes
  const allTags = useMemo(() => {
    const tags = new Set();
    Object.values(nodes).forEach(node => {
      if (node.tags) {
        node.tags.forEach(tag => tags.add(tag));
      }
    });
    return Array.from(tags);
  }, [nodes]);

  // Filter nodes based on search and filters
  const filteredNodes = useMemo(() => {
    return Object.values(nodes).filter(node => {
      // Search query filter
      const matchesSearch = !searchQuery || 
        node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (node.subtitle && node.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (node.description && node.description.toLowerCase().includes(searchQuery.toLowerCase()));

      // Priority filter
      const matchesPriority = selectedPriority === 'all' || node.priority === selectedPriority;

      // Tags filter
      const matchesTags = selectedTags.length === 0 || 
        (node.tags && selectedTags.some(tag => node.tags.includes(tag)));

      return matchesSearch && matchesPriority && matchesTags;
    });
  }, [nodes, searchQuery, selectedPriority, selectedTags]);

  // Notify parent of filter changes
  React.useEffect(() => {
    onFilterChange?.(filteredNodes.map(node => node.id));
  }, [filteredNodes, onFilterChange]);

  const clearSearch = () => {
    setSearchQuery('');
    setSelectedPriority('all');
    setSelectedTags([]);
  };

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className={`relative ${className}`}>
      {/* Search Input */}
      <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${theme.border} ${theme.cardBg} transition-all`}>
        <Search size={18} className={theme.textSecondary} />
        <input
          type="text"
          placeholder="Search nodes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`flex-1 bg-transparent outline-none ${theme.text} placeholder:${theme.textSecondary}`}
        />
        
        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`p-1 rounded-lg transition-all ${theme.hover} ${
            showFilters ? 'bg-blue-500 text-white' : theme.textSecondary
          }`}
          title="Filters"
        >
          <Filter size={16} />
        </button>

        {/* Clear Button */}
        {(searchQuery || selectedPriority !== 'all' || selectedTags.length > 0) && (
          <button
            onClick={clearSearch}
            className={`p-1 rounded-lg transition-all ${theme.hover} ${theme.textSecondary}`}
            title="Clear filters"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className={`absolute top-full left-0 right-0 mt-2 p-4 rounded-xl border ${theme.border} ${theme.cardBg} shadow-lg z-50 space-y-4`}>
          {/* Priority Filter */}
          <div>
            <label className={`block text-sm font-medium ${theme.text} mb-2`}>Priority</label>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${theme.border} ${theme.cardBg} ${theme.text} outline-none`}
            >
              <option value="all">All Priorities</option>
              {Object.keys(PRIORITY_COLORS).map(priority => (
                <option key={priority} value={priority}>
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Tags Filter */}
          {allTags.length > 0 && (
            <div>
              <label className={`block text-sm font-medium ${theme.text} mb-2`}>Tags</label>
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-sm transition-all ${
                      selectedTags.includes(tag)
                        ? 'bg-blue-500 text-white'
                        : `${theme.accent} ${theme.text} ${theme.hover}`
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search Results */}
      {searchQuery && (
        <div className={`absolute top-full left-0 right-0 mt-2 max-h-64 overflow-y-auto rounded-xl border ${theme.border} ${theme.cardBg} shadow-lg z-40`}>
          {filteredNodes.length > 0 ? (
            filteredNodes.map(node => (
              <button
                key={node.id}
                onClick={() => {
                  onNodeSelect?.(node.id);
                  setSearchQuery('');
                }}
                className={`w-full px-4 py-3 text-left transition-all ${theme.hover} border-b ${theme.border} last:border-b-0`}
              >
                <div className={`font-medium ${theme.text}`}>{node.title}</div>
                {node.subtitle && (
                  <div className={`text-sm ${theme.textSecondary} mt-1`}>{node.subtitle}</div>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: PRIORITY_COLORS[node.priority]?.[darkMode ? 'dark' : 'light'] }}
                  />
                  <span className={`text-xs ${theme.textSecondary} capitalize`}>
                    {node.priority}
                  </span>
                  {node.tags && node.tags.length > 0 && (
                    <div className="flex gap-1 ml-2">
                      {node.tags.slice(0, 2).map(tag => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 rounded-full text-xs ${theme.accent} ${theme.textSecondary}`}
                        >
                          {tag}
                        </span>
                      ))}
                      {node.tags.length > 2 && (
                        <span className={`text-xs ${theme.textSecondary}`}>
                          +{node.tags.length - 2}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </button>
            ))
          ) : (
            <div className={`px-4 py-3 text-center ${theme.textSecondary}`}>
              No nodes found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;