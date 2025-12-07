/**
 * useCampaign - Hook for fetching a single campaign
 */

import { useState, useEffect } from "react";
import apiClient from "api/apiClient";

export function useCampaign(id) {
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const fetchCampaign = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get(`/campaigns/${id}`);
        setCampaign(response.data);
        setError(null);
      } catch (err) {
        setError(err.message || "Failed to fetch campaign");
        setCampaign(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaign();
  }, [id]);

  return { campaign, loading, error };
}

