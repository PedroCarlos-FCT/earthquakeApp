import React from 'react';
import { 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  ArrowUpDown as Sort,
  X,
  Trash2 as Delete,
  FileText as Document,
  Search,
  Circle as EmptyState,
  Menu
} from 'lucide-react';

const IconWrapper = ({ 
  LucideIcon, 
  size = 'md', 
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8'
  };

  return (
    <LucideIcon
      className={`${sizeClasses[size]} ${className}`}
      {...props}
    />
  );
};

export const ChevronRightIcon = (props) => (
  <IconWrapper LucideIcon={ChevronRight} {...props} />
);

export const ChevronDownIcon = (props) => (
  <IconWrapper LucideIcon={ChevronDown} {...props} />
);

export const ChevronUpIcon = (props) => (
  <IconWrapper LucideIcon={ChevronUp} {...props} />
);

export const SortIcon = (props) => (
  <IconWrapper LucideIcon={Sort} {...props} />
);

export const XIcon = (props) => (
  <IconWrapper LucideIcon={X} {...props} />
);

export const DeleteIcon = (props) => (
  <IconWrapper LucideIcon={Delete} {...props} />
);

export const DocumentIcon = (props) => (
  <IconWrapper LucideIcon={Document} {...props} />
);

export const SearchIcon = (props) => (
  <IconWrapper LucideIcon={Search} {...props} />
);

export const EmptyStateIcon = (props) => (
  <IconWrapper LucideIcon={EmptyState} {...props} />
);

export const MenuIcon = (props) => (
  <IconWrapper LucideIcon={Menu} {...props} />
);

export default IconWrapper;
