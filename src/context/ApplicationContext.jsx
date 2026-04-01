import React, { createContext, useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchMockJobs } from '../services/api';

export const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage('smart_job_tracker_apps', []);
  const [loading, setLoading] = useState(false);

  // Initialize mock data on first load if empty
  useEffect(() => {
    const initializeData = async () => {
      if (applications.length === 0) {
        setLoading(true);
        const mockJobs = await fetchMockJobs();
        setApplications(mockJobs);
        setLoading(false);
      }
    };
    initializeData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  const addApplication = (app) => {
    setApplications((prev) => [app, ...prev]);
  };

  const updateApplication = (updatedApp) => {
    setApplications((prev) => 
      prev.map((app) => (app.id === updatedApp.id ? updatedApp : app))
    );
  };

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  const toggleBookmark = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, bookmarked: !app.bookmarked } : app
      )
    );
  };

  return (
    <ApplicationContext.Provider 
      value={{ 
        applications, 
        loading, 
        addApplication, 
        updateApplication, 
        deleteApplication, 
        toggleBookmark 
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};
