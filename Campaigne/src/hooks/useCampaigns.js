/**
 * useCampaigns - Hook for fetching and managing campaigns
 */

import { useState, useEffect } from "react";
import apiClient from "api/apiClient";

export function useCampaigns(filters = {}) {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (filters.published !== undefined) {
          params.append("published", filters.published);
        }

        const response = await apiClient.get(`/campaigns?${params.toString()}`);
        setCampaigns(response.data);
        setError(null);
      } catch (err) {
        setError(err.message || "Failed to fetch campaigns");
        setCampaigns([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, [filters.published]);

  const refetch = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.published !== undefined) {
        params.append("published", filters.published);
      }

      const response = await apiClient.get(`/campaigns?${params.toString()}`);
      setCampaigns(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch campaigns");
      setCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  return { campaigns, loading, error, refetch };
}

