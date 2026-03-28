import React, { ReactNode } from 'react';

export const ErrorBoundary: React.FC<{children: ReactNode}> = ({ children }) => {
  return <>{children}</>;
};
