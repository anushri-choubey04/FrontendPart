import React, { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider');
  }
  return context;
};

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if location exists in localStorage
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      setLocation(JSON.parse(savedLocation));
      setIsLoading(false);
    } else {
      // Show location modal if no saved location
      setIsLocationModalOpen(true);
      setIsLoading(false);
    }
  }, []);

  const updateLocation = (newLocation) => {
    setLocation(newLocation);
    localStorage.setItem('userLocation', JSON.stringify(newLocation));
    setIsLocationModalOpen(false);
  };

  const openLocationModal = () => {
    setIsLocationModalOpen(true);
  };

  const closeLocationModal = () => {
    // Only close if location is already set
    if (location) {
      setIsLocationModalOpen(false);
    }
  };

  return (
    <LocationContext.Provider
      value={{
        location,
        updateLocation,
        isLocationModalOpen,
        openLocationModal,
        closeLocationModal,
        isLoading,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};