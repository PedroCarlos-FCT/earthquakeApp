import React from 'react';

const FormInput = ({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  disabled = false,
  error = null,
  className = '',
  rounded = 'default',
  ...props
}) => {
  const roundedClasses = {
    none: 'rounded-none',
    default: 'rounded-md',
    top: 'rounded-t-md rounded-none',
    bottom: 'rounded-b-md rounded-none',
    full: 'rounded-full'
  };

  const baseClasses = `appearance-none relative block w-full px-3 py-2 border placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${roundedClasses[rounded]}`;
  
  const borderClasses = error 
    ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
    : 'border-gray-300';

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className={type === 'hidden' ? 'sr-only' : 'block text-sm font-medium text-gray-700 mb-1'}>
          {label}
        </label>
      )}
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`${baseClasses} ${borderClasses}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default FormInput;
