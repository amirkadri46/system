import React from 'react';
import { PRIORITY_COLORS } from '../constants/theme';

const StatusBar = ({ theme, darkMode, nodeCount }) => {
  return (
    <div className={`${theme.cardBg} ${theme.border} border-t px-6 py-3 ${theme.textSecondary} text-sm flex items-center justify-between transition-colors backdrop-blur-xl bg-opacity-95`}
         style={{ boxShadow: darkMode ? '0 -4px 20px rgba(0,0,0,0.3)' : '0 -4px 20px rgba(0,0,0,0.1)' }}>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className={`${theme.text} font-semibold`}>Controls:</span>
          <span>Drag nodes anywhere</span>
          <span className="opacity-50">•</span>
          <span>Space + Drag to pan</span>
          <span className="opacity-50">•</span>
          <span>Ctrl + Scroll to zoom</span>
          <span className="opacity-50">•</span>
          <span>Double-click to fit view</span>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${theme.accent}`}>
          <span className={theme.textSecondary}>Total Nodes:</span>
          <strong className={`${theme.text} text-base`}>{nodeCount}</strong>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {Object.entries(PRIORITY_COLORS).map(([key, value]) => (
          <div key={key} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full shadow-md"
              style={{ 
                backgroundColor: darkMode ? value.dark : value.light,
                boxShadow: `0 0 8px ${darkMode ? value.dark : value.light}40`
              }}
            ></div>
            <span className="text-xs capitalize font-medium">{key}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(StatusBar);
