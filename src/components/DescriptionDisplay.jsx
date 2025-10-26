import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const DescriptionDisplay = ({ description, theme, maxLength = 200 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!description) return null;

  const shouldTruncate = description.length > maxLength;
  const displayText = shouldTruncate && !isExpanded 
    ? description.substring(0, maxLength) + '...'
    : description;

  return (
    <div className="mt-2">
      <div 
        className={`${theme.textSecondary} text-xs leading-relaxed break-words transition-all duration-200 ${
          isExpanded ? 'max-h-32 overflow-y-auto' : 'max-h-12 overflow-hidden'
        }`}
        style={{ 
          wordWrap: 'break-word', 
          overflowWrap: 'break-word',
          wordBreak: 'break-word',
          maxWidth: '100%',
          width: '100%'
        }}
      >
        {displayText}
      </div>
      {shouldTruncate && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          className={`flex items-center gap-1 mt-1 text-xs ${theme.text} hover:text-blue-500 transition-colors font-medium`}
        >
          {isExpanded ? (
            <>
              <ChevronUp size={12} />
              Show Less
            </>
          ) : (
            <>
              <ChevronDown size={12} />
              Show More
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default DescriptionDisplay;