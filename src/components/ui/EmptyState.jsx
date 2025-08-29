import React from 'react';
import { EmptyStateIcon } from './Icons';

const EmptyState = ({ 
  icon = null,
  title,
  description = null,
  action = null,
  className = ''
}) => {
  const defaultIcon = (
    <EmptyStateIcon size="lg" className="text-gray-300" />
  );

  return (
    <div className={`text-center py-8 text-gray-500 ${className}`}>
      {icon || defaultIcon}
      <p className="text-base font-medium">{title}</p>
      {description && (
        <p className="text-sm mt-1">{description}</p>
      )}
      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
