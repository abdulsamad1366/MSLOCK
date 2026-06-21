import React from 'react';
import { DoorClosed, Lock, FolderHeart, Cpu } from 'lucide-react';

const iconMap = {
  DoorHandle: DoorClosed,
  Lock: Lock,
  Folder: FolderHeart,
  Cpu: Cpu
};

/**
 * Category selection circle button.
 * @param {Object} props
 * @param {Object} props.category - The category object.
 * @param {boolean} props.isActive - Whether this category is currently selected.
 * @param {function(string): void} props.onClick - Click handler.
 */
export const CategoryCircle = ({ category, isActive, onClick }) => {
  const IconComponent = iconMap[category.icon] || Lock;

  return (
    <button
      onClick={() => onClick(category.id)}
      className="flex flex-col items-center group focus:outline-none"
    >
      <div
        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center border-2 transition-all duration-300 mb-3 transform group-hover:scale-105 ${
          isActive
            ? 'border-brand-gold bg-brand-gold/10 text-brand-gold ring-4 ring-brand-gold/20'
            : 'border-gray-300 bg-surface-white text-gray-500 hover:border-brand-gold hover:text-brand-gold'
        }`}
      >
        <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 transition-transform group-hover:rotate-6" />
      </div>
      <span
        className={`font-heading text-xs uppercase tracking-wider font-semibold transition-colors ${
          isActive ? 'text-brand-gold' : 'text-brand-black group-hover:text-brand-gold'
        }`}
      >
        {category.name}
      </span>
    </button>
  );
};
