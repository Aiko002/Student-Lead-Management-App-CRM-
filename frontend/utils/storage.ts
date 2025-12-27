import AsyncStorage from '@react-native-async-storage/async-storage';
import { Lead } from '../types/Lead';

const LEADS_STORAGE_KEY = '@student_leads';

export const storageUtils = {
  // Get all leads
  async getLeads(): Promise<Lead[]> {
    try {
      const leadsJson = await AsyncStorage.getItem(LEADS_STORAGE_KEY);
      if (leadsJson) {
        return JSON.parse(leadsJson);
      }
      return [];
    } catch (error) {
      console.error('Error getting leads:', error);
      return [];
    }
  },

  // Save all leads
  async saveLeads(leads: Lead[]): Promise<void> {
    try {
      await AsyncStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    } catch (error) {
      console.error('Error saving leads:', error);
      throw error;
    }
  },

  // Add a new lead
  async addLead(lead: Lead): Promise<void> {
    try {
      const leads = await this.getLeads();
      leads.push(lead);
      await this.saveLeads(leads);
    } catch (error) {
      console.error('Error adding lead:', error);
      throw error;
    }
  },

  // Update a lead
  async updateLead(id: string, updatedLead: Lead): Promise<void> {
    try {
      const leads = await this.getLeads();
      const index = leads.findIndex(l => l.id === id);
      if (index !== -1) {
        leads[index] = updatedLead;
        await this.saveLeads(leads);
      }
    } catch (error) {
      console.error('Error updating lead:', error);
      throw error;
    }
  },

  // Delete a lead
  async deleteLead(id: string): Promise<void> {
    try {
      const leads = await this.getLeads();
      const filteredLeads = leads.filter(l => l.id !== id);
      await this.saveLeads(filteredLeads);
    } catch (error) {
      console.error('Error deleting lead:', error);
      throw error;
    }
  },

  // Get a single lead by ID
  async getLeadById(id: string): Promise<Lead | null> {
    try {
      const leads = await this.getLeads();
      return leads.find(l => l.id === id) || null;
    } catch (error) {
      console.error('Error getting lead by ID:', error);
      return null;
    }
  },

  // Clear all leads (for testing)
  async clearAllLeads(): Promise<void> {
    try {
      await AsyncStorage.removeItem(LEADS_STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing leads:', error);
      throw error;
    }
  }
};
