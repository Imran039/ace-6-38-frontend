/**
 * useBusinessCampaigns - Hook for business users to manage campaigns
 */

import { useState, useCallback } from "react";
import apiClient from "api/apiClient";

export function useBusinessCampaigns() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createCampaign = useCallback(async (campaignData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.post("/campaigns", campaignData);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || "Failed to create campaign";
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCampaign = useCallback(async (id, campaignData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.put(`/campaigns/${id}`, campaignData);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || "Failed to update campaign";
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCampaign = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      await apiClient.delete(`/campaigns/${id}`);
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || "Failed to delete campaign";
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const claimReward = useCallback(async (campaignId, rewardId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.post(`/campaigns/${campaignId}/claim`, { rewardId });
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || "Failed to claim reward";
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    createCampaign,
    updateCampaign,
    deleteCampaign,
    claimReward,
    loading,
    error,
  };
}

