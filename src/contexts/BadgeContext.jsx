// src/contexts/BadgeContext.js
import React, { createContext, useState } from 'react';

export const BadgeContext = createContext();

export const BadgeProvider = ({ children }) => {
  const [showBadge, setShowBadge] = useState(false);
  const [badgeCount, setBadgeCount] = useState(0);

  const showNewBadge = () => {
    setShowBadge(true);
    setBadgeCount(prev => prev + 1);
  };

  const hideBadge = () => {
    setShowBadge(false);
    setBadgeCount(0);
  };

  return (
    <BadgeContext.Provider value={{ showBadge, badgeCount, showNewBadge, hideBadge }}>
      {children}
    </BadgeContext.Provider>
  );
};

