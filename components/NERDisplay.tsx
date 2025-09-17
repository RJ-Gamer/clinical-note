import React, { useMemo } from 'react';
import type { Entity } from '../types';
import { ENTITY_COLORS } from '../constants';

interface NERDisplayProps {
  entities: Entity[];
}

const NERDisplay: React.FC<NERDisplayProps> = ({ entities }) => {
  const legendItems = useMemo(() => {
    const labels = new Set(entities.map(e => e.label.toUpperCase()));
    return Array.from(labels).map(label => ({
      label,
      color: ENTITY_COLORS[label] || ENTITY_COLORS.DEFAULT,
    }));
  }, [entities]);
  
  return (
    <div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
        {legendItems.map(item => (
            <div key={item.label} className="flex items-center gap-2 text-xs">
                <span className={`w-3 h-3 rounded-full ${item.color.split(' ')[0]}`}></span>
                <span className="text-slate-600 dark:text-slate-400 font-medium">{item.label}</span>
            </div>
        ))}
      </div>
      <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-md leading-relaxed text-sm">
        {entities.map((part, index) => {
          const colorClass = ENTITY_COLORS[part.label.toUpperCase()] || ENTITY_COLORS.DEFAULT;
          return (
             part.label !== 'TEXT'
              ? (
                <span key={index} className={`px-1.5 py-0.5 rounded-md font-medium ${colorClass}`}>
                  {part.text}
                  <span className="text-xs font-bold opacity-70 ml-1">{part.label}</span>
                </span>
              )
              : <span key={index}>{part.text}</span>
          );
        })}
      </div>
    </div>
  );
};

export default NERDisplay;