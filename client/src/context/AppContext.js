import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import analysisService from '../services/analysisService';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  
  const [history, setHistory] = useState([]);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load user's analyses from backend when user changes
  useEffect(() => {
    const loadUserData = async () => {
      if (user && authService.isAuthenticated()) {
        try {
          const response = await analysisService.getAnalyses();
          if (response.analyses) {
            setHistory(response.analyses.map(a => ({
              id: a.id,
              timestamp: a.createdAt,
              fileName: a.fileName,
              matchScore: a.matchScore,
              preview: {
                fileName: a.fileName,
                matchScore: a.matchScore,
                matchingSkills: [],
                missingSkills: [],
                missingKeywords: [],
                suggestions: []
              }
            })));
          }
        } catch (error) {
          console.error('Failed to load analyses:', error);
        }
      } else {
        setHistory([]);
      }
    };

    loadUserData();
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setCurrentAnalysis(null);
    setHistory([]);
  };

  const addToHistory = async (analysis) => {
    const newEntry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      fileName: analysis.fileName,
      matchScore: analysis.matchScore,
      preview: analysis
    };
    setHistory(prev => [newEntry, ...prev]);

    // Save to backend if user is authenticated
    if (user && authService.isAuthenticated()) {
      try {
        await analysisService.saveAnalysis({
          fileName: analysis.fileName,
          matchScore: analysis.matchScore,
          matchingSkills: analysis.matchingSkills || [],
          missingSkills: analysis.missingSkills || [],
          missingKeywords: analysis.missingKeywords || [],
          suggestions: analysis.suggestions || [],
          resumeText: analysis.resumeText,
          jobDescription: analysis.jobDescription
        });
      } catch (error) {
        console.error('Failed to save analysis:', error);
      }
    }
  };

  const deleteFromHistory = async (id) => {
    setHistory(prev => prev.filter(item => item.id !== id));
    
    // Delete from backend
    if (user && authService.isAuthenticated()) {
      try {
        await analysisService.deleteAnalysis(id);
      } catch (error) {
        console.error('Failed to delete analysis:', error);
      }
    }
  };

  const clearHistory = async () => {
    setHistory([]);
    
    // Clear from backend
    if (user && authService.isAuthenticated()) {
      try {
        await analysisService.clearAllAnalyses();
      } catch (error) {
        console.error('Failed to clear analyses:', error);
      }
    }
  };

  const value = {
    user,
    login,
    logout,
    history,
    addToHistory,
    deleteFromHistory,
    clearHistory,
    currentAnalysis,
    setCurrentAnalysis,
    isLoading,
    setIsLoading
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
