import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Lead, LeadFormData } from '../types/Lead';
import { storageUtils } from '../utils/storage';

interface LeadsContextType {
  leads: Lead[];
  loading: boolean;
  addLead: (leadData: LeadFormData) => Promise<void>;
  updateLead: (id: string, leadData: LeadFormData) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  getLeadById: (id: string) => Lead | undefined;
  refreshLeads: () => Promise<void>;
}

const LeadsContext = createContext<LeadsContextType | undefined>(undefined);

export const LeadsProvider = ({ children }: { children: ReactNode }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  // Load leads on mount
  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    try {
      setLoading(true);
      const storedLeads = await storageUtils.getLeads();
      // Sort by creation date (newest first)
      const sortedLeads = storedLeads.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setLeads(sortedLeads);
    } catch (error) {
      console.error('Error loading leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const addLead = async (leadData: LeadFormData) => {
    try {
      const newLead: Lead = {
        id: Date.now().toString(),
        ...leadData,
        createdAt: new Date().toISOString(),
      };
      await storageUtils.addLead(newLead);
      await loadLeads(); // Refresh the list
    } catch (error) {
      console.error('Error adding lead:', error);
      throw error;
    }
  };

  const updateLead = async (id: string, leadData: LeadFormData) => {
    try {
      const existingLead = leads.find(l => l.id === id);
      if (existingLead) {
        const updatedLead: Lead = {
          ...existingLead,
          ...leadData,
        };
        await storageUtils.updateLead(id, updatedLead);
        await loadLeads(); // Refresh the list
      }
    } catch (error) {
      console.error('Error updating lead:', error);
      throw error;
    }
  };

  const deleteLead = async (id: string) => {
    try {
      await storageUtils.deleteLead(id);
      await loadLeads(); // Refresh the list
    } catch (error) {
      console.error('Error deleting lead:', error);
      throw error;
    }
  };

  const getLeadById = (id: string): Lead | undefined => {
    return leads.find(l => l.id === id);
  };

  const refreshLeads = async () => {
    await loadLeads();
  };

  return (
    <LeadsContext.Provider
      value={{
        leads,
        loading,
        addLead,
        updateLead,
        deleteLead,
        getLeadById,
        refreshLeads,
      }}
    >
      {children}
    </LeadsContext.Provider>
  );
};

export const useLeads = () => {
  const context = useContext(LeadsContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadsProvider');
  }
  return context;
};
