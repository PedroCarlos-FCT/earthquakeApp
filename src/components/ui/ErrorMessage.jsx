import React from 'react';
import Button from './Button';

const ErrorMessage = ({ 
  title = 'Error',
  message,
  onRetry = null,
  retryText = 'Try again',
  className = ''
}) => {
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}>
      <div className="flex">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-red-800">{title}</h3>
          {message && (
            <p className="text-sm text-red-700 mt-1">{message}</p>
          )}
        </div>
        {onRetry && (
          <div className="ml-auto pl-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onRetry}
              className="text-red-800 hover:text-red-900"
            >
              {retryText}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
