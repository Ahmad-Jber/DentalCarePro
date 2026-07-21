"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Features = {
  appointments: boolean;
  dentalHistory: boolean;
  registration: boolean;
  deletion: boolean;
  analytics: boolean;
  multilang: boolean;
};

const DEFAULT_FEATURES: Features = {
  appointments: true,
  dentalHistory: true,
  registration: true,
  deletion: true,
  analytics: true,
  multilang: true,
};

type FeatureContextType = {
  features: Features;
  setFeatures: React.Dispatch<React.SetStateAction<Features>>;
  loading: boolean;
  refreshFeatures: () => Promise<void>;
};

const FeatureContext = createContext<FeatureContextType>({
  features: DEFAULT_FEATURES,
  setFeatures: () => {},
  loading: true,
  refreshFeatures: async () => {},
});

export function FeatureProvider({ children }: { children: React.ReactNode }) {
  const [features, setFeatures] = useState<Features>(DEFAULT_FEATURES);
  const [loading, setLoading] = useState(true);

  const fetchFeatures = async () => {
    try {
      const res = await fetch('/api/features');
      if (res.ok) {
        const data = await res.json();
        setFeatures(data);
      }
    } catch (error) {
      console.error('Failed to fetch features', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeatures();
  }, []);

  return (
    <FeatureContext.Provider value={{ features, setFeatures, loading, refreshFeatures: fetchFeatures }}>
      {children}
    </FeatureContext.Provider>
  );
}

export function useFeatures() {
  return useContext(FeatureContext);
}
